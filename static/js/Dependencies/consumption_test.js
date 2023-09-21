async function run_consumption_test(settings, outcomes_count, done) {
	// ========================================================
	// 						FUCNTIONS
	// ========================================================
	function trackMouseMove(event) {
		mouseMove_events.push({ x: event.clientX, y: event.clientY, rt: Date.now() - startTime });
	}

	function renderCost(eventData) {
		document.getElementById('cost_indicator_CT_').style.animationDuration = String(settings.costAnimDuration / 1000) + 's' // **
		var cost_indicator_id = dom_helper.duplicate('cost_indicator_CT_');
		document.getElementById(cost_indicator_id).style.top = eventData.clientY + 'px' // **
		document.getElementById(cost_indicator_id).style.left = eventData.clientX + 'px'// **
		dom_helper.show(cost_indicator_id);
		// handle outcome status:
		outcomes_count.gold -= settings.action_cost;
		document.getElementById('gold_reward_sum').innerText = outcomes_count.gold
	}

	function elementClickedFunc(event) {
		var clickedStimType = settings.stim_types.filter((el) => this.id.includes(el))[0];

		// Handle outcomes and related animations
		// ---------------------------------------------
		renderCost(event)

		if (clickedStimType == 'ice_object') {
			outcomes_count.ice++
			var isWin = Math.random() < settings.iceRewardProb // check if it is a win.
			if (isWin) {
				outcomes_count['under_ice'].push(['blue', 'red'][Math.floor(Math.random() * 2)]) // choose in random which reward is it.
			} else {
				outcomes_count['under_ice'].push('no_win')
			}
			document.getElementById('ice_reward_sum').innerText = outcomes_count.ice
			dom_helper.rerun_animation('ice_reward_sum', 'numberChange')
		} else if (['blue_gem', 'red_gem'].includes(clickedStimType)) {
			// remove the _gem from clickedStimType
			var clickedStimColor = clickedStimType.split('_')[0]
			outcomes_count[clickedStimColor]++
			document.getElementById(clickedStimColor + '_reward_sum').innerText = outcomes_count[clickedStimColor]
			dom_helper.rerun_animation(clickedStimColor + '_reward_sum', 'numberChange')
		}

		CT_Elements.filter((el) => el.clone_id === this.id)[0].clickTime.push(Date.now() - startTime); // record the pressing time
		hits_count++;
		hitEventData = {
			clickTime: Date.now() - startTime,
			timeStamp: event.timeStamp,
			type: event.type,
			position: {
				clientX: event.clientX,
				clientY: event.clientY,
				layerX: event.layerX,
				layerY: event.layerY,
				offsetX: event.offsetX,
				offsetY: event.offsetY,
				pageX: event.pageX,
				pageY: event.pageY,
				screenX: event.screenX,
				screenY: event.screenY,
				x: event.x,
				y: event.y,
			}
		}
		hits_events.push(hitEventData);
		// add a few keys and values to the data:

		CT_data.CT_Elements_state = CT_Elements;
		CT_data.CT_hits_count = hits_count;
		CT_data.CT_hits_events = hits_events;
		CT_data[clickedStimType + '_count']++; // add 1 to the relevant stim type

		dom_helper.add_css_class(this.id, 'disappearGradually'); // make stimulus desappear gradually
		setTimeout(() => dom_helper.add_css_class(this.id, 'hidden'), settings.element_disappearing_time); // remove stimulus
		if (!CT_Elements.filter((el) => !el.clickTime.length).length) { // check if all elements were collected
			endConsumptionTest(timeCounter, secsLeft)
		}
	}

	function missedClick(event) {
		// cost
		renderCost(event)

		// data
		misses_count++;
		missEventData = {
			clickTime: Date.now() - startTime,
			timeStamp: event.timeStamp,
			type: event.type,
			position: {
				clientX: event.clientX,
				clientY: event.clientY,
				layerX: event.layerX,
				layerY: event.layerY,
				offsetX: event.offsetX,
				offsetY: event.offsetY,
				pageX: event.pageX,
				pageY: event.pageY,
				screenX: event.screenX,
				screenY: event.screenY,
				x: event.x,
				y: event.y,
			}
		};
		misses_events.push(missEventData);
		CT_data.CT_misses_count = misses_count;
		CT_data.CT_misses_events = misses_events;
	}

	// when finish the task:
	function endConsumptionTest(timeCounter, secsLeft) {
		// return // ******* debugging
		clearInterval(timeCounter) // stop the counter
		CT_data.CT_finish_status = {
			finish_time_date: new Date(),
			duration: Date.now() - startTime,
			total_presses: hits_count + misses_count,
		}
		dom_helper.set_text('CT_goodbye_message', settings.finishMessage)
		if (!secsLeft) {// if time is up clear the reamined stimuli from the screen
			var CT_ElementsArray = document.getElementsByClassName('CT_Element')
			for (var i = 0; i < CT_ElementsArray.length; i++) {
				CT_ElementsArray[i].classList.add('hidden')
			}
		}
		// stop recording misses (click) events
		document.getElementById('consump_test_bg').onclick = '';
		document.getElementById('space_bg').onclick = '';
		document.getElementById('time_left_counter').onclick = '';
		setTimeout(() => {
			dom_helper.add_css_class('consump_test_bg', 'closing')
			dom_helper.add_css_class('space_bg', 'closing')
			dom_helper.hide('time_left_counter')
			dom_helper.hide('CT_goodbye_message')
		}, 1000)
		setTimeout(() => {
			dom_helper.hide('consump_test_bg')
			dom_helper.hide('space_bg')
			document.removeEventListener("mousemove", trackMouseMove);
			CT_data.mouseMove_events = mouseMove_events;
			done(CT_data)
		}, 2500);
	}

	// ========================================================
	// 			INITIALIZE STUFF AND APPLY APPEARANCE
	// ========================================================
	// define main array:
	let CT_Elements = [];
	let misses_count = 0;
	let misses_events = [];
	let hits_count = 0;
	let hits_events = [];
	let mouseMove_events = [];
	let CT_data = {};

	// track mouse movement:
	document.addEventListener("mousemove", trackMouseMove);

	// reveal the cave from inside:
	dom_helper.show('consump_test_bg') // ***
	dom_helper.show('space_bg') // ***
	dom_helper.add_css_class('space_bg', 'openning')
	await delay(settings.openningAnimTime);

	// place time left counter text and then get font relevant secs counter sizes (in px):
	secsLeft = settings.duration
	dom_helper.set_text('time_left_counter', secsLeft)
	const text_size = parseFloat(window.getComputedStyle(document.getElementById('time_left_counter'), null).getPropertyValue('font-size'));
	// const counterXposition = parseFloat(window.getComputedStyle(document.getElementById('time_left_counter'), null).getPropertyValue('left'));
	const counterYposition = parseFloat(window.getComputedStyle(document.getElementById('time_left_counter'), null).getPropertyValue('top'));
	// const rewardBarXposition = parseFloat(window.getComputedStyle(document.getElementById('reward_bar_wrapper_CT'), null).getPropertyValue('left'));
	// const rewardBarYposition = parseFloat(window.getComputedStyle(document.getElementById('reward_bar_wrapper_CT'), null).getPropertyValue('top'));

	// setting stimuli size and apply them:
	stimH = innerHeight * settings.stimSizeProportionOfScreen;
	stimW = stimH * settings.outcomeImageHeightWidthRatio;

	settings.stim_types.forEach((stim_type) => {
		document.getElementById('CT_' + stim_type).style.width = stimW + 'px'
		document.getElementById('CT_' + stim_type).style.height = stimH + 'px'
	})

	// limit nStim to half the theoretical max amount:
	// nStim = Math.min(settings.nStim, 0.5 * Math.floor((innerHeight * innerWidth) / (stimH * stimW)) - 1); // Rani: I added -1 to the theoretical max amount to cover for the lack of stimulus on the time counter.
	nStim = settings.nStim

	// ========================================================
	// 						RUN THE TASK
	// ========================================================
	// save initial data and meta-data:
	var startTime = Date.now();
	CT_data.CT_init_data = {
		innerWidth,
		innerHeight,
		nStim,
		stimW,
		stimH,
		startTime: startTime,
		startTime_date: new Date(),
	}
	// add and initialize counters for each stimulus type and misses:
	settings.stim_types.map(x => CT_data[x + '_count'] = 0);
	CT_data.CT_misses_count = 0;

	// Set the stimuli arrays (with position, type, and initialized clickTime) and place the stimuli:
	const n_stimuli = settings.stim_types.length;
	for (var i = 0; i < nStim; i++) {
		var x = Math.random() * (innerWidth - stimW);
		var y = Math.random() * (innerHeight - stimH);
		if (CT_Elements.some(el => Math.abs(x - el.x) <= stimW && Math.abs(y - el.y) <= stimH) || // making sure they are not going over each other
			(y < (counterYposition * 1.5 + text_size))) { //making sure they do not cover the remaining time counter.

			i -= 1
		} else {
			CT_Element = settings.stim_types[i % n_stimuli]
			var clone_id = dom_helper.duplicateSerially('CT_' + CT_Element, i)
			CT_Elements.push({ x: x, y: y, type: CT_Element, clickTime: [], clone_id: clone_id });
			document.getElementById(clone_id).style.left = x + 'px'
			document.getElementById(clone_id).style.top = y + 'px'
			document.getElementById(clone_id).onclick = elementClickedFunc;	// set onclick function:
			dom_helper.show(clone_id)
		}
	}

	// record recording misses (click) events
	document.getElementById('consump_test_bg').onclick = missedClick
	document.getElementById('space_bg').onclick = missedClick
	document.getElementById('time_left_counter').onclick = missedClick

	// Time Left Counter:
	var timeCounter = setInterval(() => {
		secsLeft--
		dom_helper.set_text('time_left_counter', secsLeft)
		if (secsLeft == 0) {
			endConsumptionTest(timeCounter, secsLeft)
		};
	}, 1000);
}
