// ****************************************************************
//                           FUNCTIONS:
// ----------------------------------------------------------------
// load the frames in case they are not already there:
async function preloadInstructionImages(totalPages = settings.n_instruction_pages, done) {
	// load the instructions pages
	for (var i = 1; i < totalPages + 1; i++) {
		var elem = document.createElement('img');
		elem.setAttribute('id', 'instructionImage-' + i)
		elem.setAttribute('class', 'full_bg_image hidden')
		elem.setAttribute('src', settings.paths.instructionsDir + "instructions_" + i + ".jpg")
		document.body.appendChild(elem);
	}

	// make sure all images were appropriately loaded:
	// ********************************************************
	await Promise.all(Array.from(document.images).filter(img => !img.complete).map(img => new Promise(resolve => { img.onload = resolve; }))).then(() => {
		console.log('images finished loading');
		done();
	});
	if (!!Array.from(document.images).filter(img => img.naturalHeight === 0).length) { // check that all images were successfully loaded - detects if there was an error in loading an image
		console.log('Problem in image loading');
		alert("A problem occured during loading instructions' images. Try to restart the game.")
		return
	}
};

// ****************************************************************
//                     INITIALIZE VARIABLES:
// ---------------------------------------------------------------
var instructions_page = 1;
// if there is a url parameter to start from a specific page: (will look like this: ?page=2)
if (window.location.search.indexOf('page') > -1) {
	instructions_page = Number(getQueryVariable('page'));
}
// changes settings.n_instruction_pages to the one in the url if it exists: (will look like this: ?to_page=5)
if (window.location.search.indexOf('to_page') > -1) {
	settings.n_instruction_pages = Number(getQueryVariable('to_page'));
}
// the whole url will look like this: ?page=2&to_page=5
var timesGoingOverInstructions = 0;
var testPassed;
var durationToDisableInstructionsButtons = 0
var showAppDemo = true
var askIfRepeatDemo = true
// a global var to comunicate with the handle_events.js:
tutorialCompleted = false;

// ****************************************************************
//                           PIPELINE:
// ---------------------------------------------------------------
var buildInstructions = function (taskTimeline_var) {

	// intialize test questions stuff:
	//---------------------------------
	var question_index = 0;
	var questions = settings.instructions_test_questions;
	var arrayOfQuestionNumbers = Object.keys(questions).map((x) => Number(x)).filter((x) => !isNaN(x))
	var n_questions = arrayOfQuestionNumbers.length;
	if (questions.toRandomizeQuestions) {
		shuffle(arrayOfQuestionNumbers)
	}
	var question_number = arrayOfQuestionNumbers[question_index]

	// PRE-LOADIMAGES:
	//------------------------------------------------------
	preLoadInstructionsImages = {
		type: 'call-function',
		func: function (done) { preloadInstructionImages(settings.n_instruction_pages, done) },
		async: true,
		data: { label: 'preloadInstructionImages' },
	};

	// **********************************************************************************************************************
	// SET WRITTEN INSTRUCTIONS:
	// **********************************************************************************************************************
	var instructions = {
		data: { label: 'instructions' },
		type: 'html-button-response-Instructions',
		trial_duration: undefined, // no time limit
		choices: ['Back', 'Continue'],
		timeline: [
			{
				stimulus: '',
				instructions_page: function () { return instructions_page },
				durationToDisableInstructionsButtons: function () { return durationToDisableInstructionsButtons },
				isNextDemoPhase: function () { return Object.keys(settings.integratedDemoTimeLineVariables).map(Number).includes(instructions_page) },
				allowSkipDemo: function () { return timesGoingOverInstructions >= 1 },
				on_load: function () {
					dom_helper.show('instructionImage-' + String(instructions_page))
				},
				on_finish: function () {
					dom_helper.hide('instructionImage-' + String(instructions_page))
				}
			}
		],
		button_html: '<button class="instructionsButtons">%choice%</button>',
	};

	// **********************************************************************************************************************
	// CONSTURCTING INTEGRATED DEMO TRIALS:
	// **********************************************************************************************************************
	// general:
	// ------------------------------
	var demo_ind = 0;
	var DEMO_trials_timlines = {};
	// get stopping points:
	var integratedDemoTrialsPoints = Object.keys(settings.integratedDemoTimeLineVariables).map(x => Number(x))
	integratedDemoTrialsPoints.sort((a, b) => a - b);

	// planet-key mapping info
	var chosen_seqs = {
		planet_red: taskTimeline_var.filter(x => x.planet == 'planet_red')[0].key_seq,
		planet_blue: taskTimeline_var.filter(x => x.planet == 'planet_blue')[0].key_seq,
		planet_yellow: taskTimeline_var.filter(x => x.planet == 'planet_yellow')[0].key_seq,
	}

	// ----------------------------------------------------------------------------------------------------------------------
	// Demo 1: see how it works (SRO trials only)
	// ----------------------------------------------------------------------------------------------------------------------
	// check if there was no response a the gambles trial

	var respForYellowPlanetMsg = {
		type: 'html-keyboard-response-timedStim',
		stimulus: function () {
			const block_type = jsPsych.timelineVariable('blockType')();
			const choiceDuration = block_type == 'dual' || block_type == 'DEMO_mixed_SRO_gambles' ?
				settings.gambles.gambles_in_dual_choice_duration :
				settings.gambles.gambles_in_single_duration()
			return `<div class="centered noRespInGambleText">` +
				`  <p>NOTE!<br/><br/>` +
				` You have been digging on the yellow planet.<br/><br/>` +
				` Please be reminded that there are NO GEMS on this planet.<br/>` +
				` Therefore, you SHOULD NOT dig on it.<br/>` +
				` Since digging is costly, doing so will REDUCE your MONEY WINNINGS.<br/><br/><br/><br/>` +
				` * This message is shown only during the instructions phase.<br/><br/>` +
				` Press the spacebar to continue.` +
				`  </p>` +
				`</div>`
		},
		response_ends_trial: true,
		choices: [jsPsych.pluginAPI.convertKeyCharacterToKeyCode('space')],
		data: { label: "respForYellowPlanetMsg" },
	};

	if_respForYellowPlanet = {
		timeline: [respForYellowPlanetMsg],
		conditional_function: function (data) {
			return false
			let prev_data = jsPsych.data.get().last(1).values()[0];
			if (prev_data.stimType == 'planet_yellow') {
				let keys_pressed = prev_data.keyPressSummary.map(x => x.key_pressed)
				let relevant_keys = prev_data.key_seq
				let is_resp = keys_pressed.some(x => relevant_keys.includes(x))
				return is_resp
			} else {
				return false
			}
		}
	};

	demo_ind++;
	// generate/adjust demo task components
	var task_SRO_instructions = Object.assign({}, task_SRO)
	task_SRO_instructions.data = { label: "task_SRO_demo1" }
	task_SRO_instructions.response_ends_trial = true
	task_SRO_instructions.trial_duration = 7200
	task_SRO_instructions.minOutcomePresentatinoTime = 1000
	settings.integratedDemoTimeLineVariables[integratedDemoTrialsPoints[demo_ind - 1]].map((x) => {
		Object.assign(x, {
			blockNum: 0,
			trialNum: 0,
			blockType: 'DEMO_SRO_only',
			blueOutcomeStatus: undefined,
			redOutcomeStatus: undefined,
			key_seq: chosen_seqs[x.planet]
		})
	})
	DEMO_trials_timlines[demo_ind] = {
		timeline: [fixation, task_SRO_instructions, if_respForYellowPlanet],
		timeline_variables: settings.integratedDemoTimeLineVariables[integratedDemoTrialsPoints[demo_ind - 1]],
		randomize_order: true
	};

	// // ----------------------------------------------------------------------------------------------------------------------
	// // Demo 2: see again and be aware to the cost, reward bar, and that you don't always win also in the red and blue planets
	// // ----------------------------------------------------------------------------------------------------------------------
	// demo_ind++;
	// // generate/adjust demo task components
	// task_SRO_instructions.data = { label: "task_SRO_demo2" }
	// settings.integratedDemoTimeLineVariables[integratedDemoTrialsPoints[demo_ind - 1]].map((x) => {
	// 	Object.assign(x, {
	// 		blockNum: 0,
	// 		trialNum: 0,
	// 		blockType: 'DEMO_SRO_only',
	// 		blueOutcomeStatus: undefined,
	// 		redOutcomeStatus: undefined,
	// 		key_seq: chosen_seqs[x.planet]
	// 	})
	// })
	// DEMO_trials_timlines[demo_ind] = {
	// 	timeline: [fixation, task_SRO_instructions, if_respForYellowPlanet],
	// 	timeline_variables: settings.integratedDemoTimeLineVariables[integratedDemoTrialsPoints[demo_ind - 1]],
	// 	randomize_order: true
	// };

	// // ----------------------------------------------------------------------------------------------------------------------
	// // Demo 3: now trials with time limit (as would be in the real game)
	// // ----------------------------------------------------------------------------------------------------------------------
	// demo_ind++;
	// // generate/adjust demo task components
	// var task_SRO_instructions = Object.assign({}, task_SRO)
	// task_SRO_instructions.data = { label: "task_SRO_demo3" }
	// settings.integratedDemoTimeLineVariables[integratedDemoTrialsPoints[demo_ind - 1]].map((x) => {
	// 	Object.assign(x, {
	// 		blockNum: 0,
	// 		trialNum: 0,
	// 		blockType: 'DEMO_SRO_only',
	// 		blueOutcomeStatus: undefined,
	// 		redOutcomeStatus: undefined,
	// 		key_seq: chosen_seqs[x.planet]
	// 	})
	// })
	// DEMO_trials_timlines[demo_ind] = {
	// 	timeline: [fixation, task_SRO_instructions, if_respForYellowPlanet],
	// 	timeline_variables: settings.integratedDemoTimeLineVariables[integratedDemoTrialsPoints[demo_ind - 1]],
	// 	randomize_order: true
	// };

	// ----------------------------------------------------------------------------------------------------------------------
	// Demo 4: now trials with hidden outcome (and with time limit)
	// ----------------------------------------------------------------------------------------------------------------------
	demo_ind++;
	// generate/adjust demo task components
	task_SRO_instructions.data = { label: "task_SRO_demo4" }
	settings.integratedDemoTimeLineVariables[integratedDemoTrialsPoints[demo_ind - 1]].map((x) => {
		Object.assign(x, {
			blockNum: 0,
			trialNum: 0,
			blockType: 'DEMO_SRO_only',
			blueOutcomeStatus: undefined,
			redOutcomeStatus: undefined,
			key_seq: chosen_seqs[x.planet]
		})
	})
	DEMO_trials_timlines[demo_ind] = {
		timeline: [fixation, task_SRO_instructions, if_respForYellowPlanet],
		timeline_variables: settings.integratedDemoTimeLineVariables[integratedDemoTrialsPoints[demo_ind - 1]],
		randomize_order: true
	};

	// ----------------------------------------------------------------------------------------------------------------------
	// Demo 5: consumption test
	// ----------------------------------------------------------------------------------------------------------------------
	demo_ind++;
	// generate/adjust demo task components
	var consumption_test_instructions = Object.assign({}, consumption_test)
	consumption_test_instructions.data = { label: "consumption_test_demo5" }
	settings.integratedDemoTimeLineVariables[integratedDemoTrialsPoints[demo_ind - 1]].map((x) => {
		Object.assign(x, {
			blockNum: 0,
			trialNum: 0,
			blockType: 'DEMO_consumption_test_only',
		})
	})
	// remove the reminder about the selling of gems fromt the get ready to consumption test screen:
	get_ready_consumption_test_instructions = Object.assign({}, get_ready_consumption_test)
	get_ready_consumption_test_instructions.html = function () {
		return `<div id="consump_message_box">` +
			`<div id="manip_message_text">` +
			`<p>You are approaching a meteor shower.<br>You will have ${settings.consumptionTest.duration} seconds during which you can collect ` +
			`any item on the screen by clicking on it (using your mouse).<br><br>` +
			`<br><br>Each attempt (mouse click) COSTS ${settings.consumptionTest.action_cost} gold units.</p>` +
			`<img id="mini_image_meteor_shower" src=${meteor_shower_w_bg} />` +
			`<p id="consump_confirmMsg">Click 'Start' once you are ready'.</p>` +
			'<input type="submit" class="jspsych-btn jspsych-survey-html-form consump_startButton" value="Start"></input>' +
			`</div>` +
			`</div>`
	}
	DEMO_trials_timlines[demo_ind] = {
		timeline: [fixation, get_ready_consumption_test_instructions, consumption_test_instructions],
		timeline_variables: settings.integratedDemoTimeLineVariables[integratedDemoTrialsPoints[demo_ind - 1]],
	};

	// ----------------------------------------------------------------------------------------------------------------------
	// Demo 6: show summary screen
	// ----------------------------------------------------------------------------------------------------------------------
	demo_ind++;
	// generate/adjust demo task components
	var block_SRO_summary_instructions = Object.assign({}, block_SRO_summary)
	block_SRO_summary_instructions.data = { label: "block_SRO_summary_instructions_demo6and7" }
	block_SRO_summary_instructions.on_start = function (trial) {
		var under_ice_outcomes = ['red', 'red', 'blue', 'blue', 'no_win', 'no_win', 'no_win', 'no_win', 'no_win', 'no_win', 'no_win']
		under_ice_outcomes.shuffle()
		trial.outcomes_count = { ice: 11, red: 4, blue: 4, gold: 37, under_ice: under_ice_outcomes }
	}
	block_SRO_summary_instructions.stimulus = function () {
		return create_summary_HTML({ ice: 11, red: 4, blue: 4, gold: 37 })
	}
	settings.integratedDemoTimeLineVariables[integratedDemoTrialsPoints[demo_ind - 1]].map((x) => {
		Object.assign(x, {
			blockNum: 0,
			trialNum: 0,
			blockType: 'DEMO_block_SRO_summary_only',
			redOutcomeStatus: undefined,
			blueOutcomeStatus: undefined,
		})
	})
	DEMO_trials_timlines[demo_ind] = {
		timeline: [fixation, block_SRO_summary_instructions],
		timeline_variables: settings.integratedDemoTimeLineVariables[integratedDemoTrialsPoints[demo_ind - 1]],
	};

	// ----------------------------------------------------------------------------------------------------------------------
	// Demo 7 + 8: manipulaiton - FULL for both planet
	// ----------------------------------------------------------------------------------------------------------------------
	demo_ind++;
	var deval_demo_indices = [demo_ind]
	// demo_ind++;
	// deval_demo_indices.push(demo_ind)

	// generate/adjust demo task components
	var SRO_manipulation_instructions = Object.assign({}, SRO_manipulation)
	SRO_manipulation_instructions.data = { label: "SRO_manipulation_instructions_instructions_demo7and8" }
	SRO_manipulation_instructions.preamble = function () {
		return `<div id="manip_message_images">` +
			`<img class="full_bg_image" src="static/images/assets/space.png">` +
			`<img class="manip_image dance" src="${eval('planet_' + jsPsych.timelineVariable('stim')())}">` +
			`<img id="astronaut" class="astronaut_anim hidden" src=${eval('astronaut_' + jsPsych.timelineVariable('stim')())}>` +
			`<img id="astronaut_spaceship" class="astro_spaceship land_on_plant hidden" src=${eval(`spaceship_${jsPsych.timelineVariable('stim')()}`)}>` +
			`<img id="astronaut_spaceship_fire" class="astro_spaceship land_on_plant hidden" src=${eval(`spaceship_${jsPsych.timelineVariable('stim')()}_fire`)}>` +
			`</div>`
	}

	SRO_manipulation_instructions.html = function () {
		return '' +
			`<div id="manip_message_box" class="hidden">` +
			`<div id="manip_message_text">` +
			`<p id="textMainMSG" class="hidden">The astronaut on the <b>${jsPsych.timelineVariable('stim')().toUpperCase()} planet</b> has an <b>IMPORTANT MESSAGE!</b></p>` +
			`<p id="confirmManipMsg" class="appearGraduallyAnim hidden">Type '[CONFIRMATION_CODE_PLACEHOLDER_1]' to view the message.</p>` +
			'<p id="inputBox" class="appearGraduallyAnim hidden"><input id="insideInputBox" name="code_entered" type="text" autocomplete="off"/></p>' +
			'<input id="formButton_1" type="submit" class="jspsych-btn jspsych-survey-html-form msgConfirmationButton appearGraduallyAnim hidden" value="Continue"></input>' +
			`</div>` +
			`</div>` +
			`<div id="astronaut_message_box" class="hidden">` +
			`<div id="left-point" class="hidden"></div>` +
			`<div id="astronaut_message_text">` +
			`<p id="astronaut_textMainMSG_1" class="hidden">I have to leave the <b>${jsPsych.timelineVariable('stim')().toUpperCase()} planet</b> now.</b></p>` +
			`<p id="astronaut_textMainMSG_2" class="hidden">You will <b>NOT</b> be able to sell <b>${jsPsych.timelineVariable('stim')().toUpperCase()} gems</b> from this </p>` +
			`<p id="astronaut_textMainMSG_3" class="hidden">moment onwards!</p>` +
			`<p id="astronaut_confirmManipMsg" class="appearGraduallyAnim hidden">To confirm that you have read this message and continue type '[CONFIRMATION_CODE_PLACEHOLDER_2]'</p>` +
			'<p id="astronaut_inputBox" class="appearGraduallyAnim hidden"><input id="astronaut_insideInputBox" name="code_entered" type="text" autocomplete="off"/></p>' +
			'<input id="formButton_2" type="submit" class="jspsych-btn jspsych-survey-html-form astronaut_msgConfirmationButton appearGraduallyAnim hidden" value="Continue"></input>' +
			`</div>` +
			`</div>` +
			`<div id="summary_message_box" class="hidden">` +
			`<div id="summary_message_text">` +
			`<p id="summary_textMainMSG_1" class="hidden"><b>The astronaut on the ${jsPsych.timelineVariable('stim')().toUpperCase()} planet HAS LEFT.</b></p>` +
			`<p id="summary_textMainMSG_2" class="hidden"><b>${jsPsych.timelineVariable('stim')().toUpperCase()} gems</b>, no matter where they are found (whether in METEOR</p>` +
			`<p id="summary_textMainMSG_3" class="hidden">SHOWERS or on the ${jsPsych.timelineVariable('stim')().toUpperCase()} PLANET), can NO longer earn you gold!</p>` +
			`<button id="summaryButton" type="button" class="jspsych-btn jspsych-survey-html-form summary_msgConfirmationButton appearGraduallyAnim hidden">Continue</button>` +
			`</div>` +
			`</div>`
	}

	for (var i = 0; i < deval_demo_indices.length; i++) {
		settings.integratedDemoTimeLineVariables[integratedDemoTrialsPoints[deval_demo_indices[i] - 1]].map((x) => {
			Object.assign(x, {
				blockNum: 0,
				trialNum: 0,
				blockType: 'DEMO_devaluation_only',
			})
		})
	}

	deval_demo_indices.shuffle() // randomize the order of the red and blue planets
	for (var i = 0; i < deval_demo_indices.length; i++) {
		DEMO_trials_timlines[Math.min(...deval_demo_indices) + i] = {
			timeline: [fixation, SRO_manipulation_instructions],
			timeline_variables: settings.integratedDemoTimeLineVariables[integratedDemoTrialsPoints[deval_demo_indices[i] - 1]],
		};
	}

	// // ----------------------------------------------------------------------------------------------------------------------
	// // Demo 9: end of task SRO summary (gold acquired and money won)
	// // ----------------------------------------------------------------------------------------------------------------------
	// demo_ind++;
	// // generate/adjust demo task components
	// var endOfTask_SRO_summary_instructions = Object.assign({}, endOfTask_SRO_summary)
	// endOfTask_SRO_summary_instructions.data = { label: "task_endTask_SRO_summary_demo9" }
	// endOfTask_SRO_summary_instructions.demoShowingFixedMoney = true
	// endOfTask_SRO_summary_instructions.on_start = function (trial) {
	// 	var under_ice_outcomes = ['red', 'red', 'blue', 'blue', 'no_win', 'no_win', 'no_win', 'no_win', 'no_win', 'no_win', 'no_win']
	// 	under_ice_outcomes.shuffle()
	// 	trial.outcomes_count = { ice: 11, red: 4, blue: 4, gold: 37, under_ice: under_ice_outcomes }
	// }
	// endOfTask_SRO_summary_instructions.stimulus = function () {
	// 	return create_summary_HTML({ ice: 11, red: 4, blue: 4, gold: 37 })
	// }
	// settings.integratedDemoTimeLineVariables[integratedDemoTrialsPoints[demo_ind - 1]].map((x) => {
	// 	Object.assign(x, {
	// 		blockNum: 0,
	// 		trialNum: 0,
	// 		blockType: 'DEMO_endTask_SRO_summary_only',
	// 	})
	// })
	// DEMO_trials_timlines[demo_ind] = {
	// 	timeline: [fixation, endOfTask_SRO_summary_instructions],
	// 	timeline_variables: settings.integratedDemoTimeLineVariables[integratedDemoTrialsPoints[demo_ind - 1]],
	// };

	// ----------------------------------------------------------------------------------------------------------------------
	// Demo 10: gambles (no time limit)
	// ----------------------------------------------------------------------------------------------------------------------
	demo_ind++;
	// generate/adjust demo task components
	var present_and_choose_gamble_instructions = Object.assign({}, present_and_choose_gamble)
	present_and_choose_gamble_instructions.data = { label: "choose_gambles_demo10" }
	present_and_choose_gamble_instructions.trial_duration = null


	settings.integratedDemoTimeLineVariables[integratedDemoTrialsPoints[demo_ind - 1]].map((x) => {
		Object.assign(x, {
			blockNum: 0,
			trialNum: 0,
			blockType: 'DEMO_choose_gambles_no_time_limit',
		})
	})
	DEMO_trials_timlines[demo_ind] = {
		timeline: [fixation, present_and_choose_gamble_instructions],
		timeline_variables: settings.integratedDemoTimeLineVariables[integratedDemoTrialsPoints[demo_ind - 1]],
		randomize_order: true
	};

	// // ----------------------------------------------------------------------------------------------------------------------
	// // Demo 11: Lottery (win)
	// // ----------------------------------------------------------------------------------------------------------------------
	// demo_ind++;
	// // generate/adjust demo task components
	// var gamble_lottery_instructions = Object.assign({}, gamble_lottery)
	// gamble_lottery_instructions.data = { label: "resolve_gambles_demo11" }
	// gamble_lottery_instructions.gamble_choices = jsPsych.timelineVariable('gamble_choices')
	// gamble_lottery_instructions.stimulus = () => create_gambleLottery_HTML(jsPsych.timelineVariable('gamble_choices')())
	// gamble_lottery_instructions.isDemo = true
	// gamble_lottery_instructions.lottery_gamble = jsPsych.timelineVariable('lottery_gamble')
	// gamble_lottery_instructions.lottery_win = jsPsych.timelineVariable('lottery_win')

	// // randomly shuflle the "chosen" galaxies:
	// settings.integratedDemoTimeLineVariables[integratedDemoTrialsPoints[demo_ind - 1]][0].gamble_choices.shuffle()

	// settings.integratedDemoTimeLineVariables[integratedDemoTrialsPoints[demo_ind - 1]].map((x) => {
	// 	Object.assign(x, {
	// 		blockNum: 0,
	// 		trialNum: 0,
	// 		blockType: 'DEMO_resolve_gambles',
	// 	})
	// })
	// DEMO_trials_timlines[demo_ind] = {
	// 	timeline: [fixation, gamble_lottery_instructions],
	// 	timeline_variables: settings.integratedDemoTimeLineVariables[integratedDemoTrialsPoints[demo_ind - 1]],
	// };

	// ----------------------------------------------------------------------------------------------------------------------
	// Demo 12: mixed trials (SRO and gambles)
	// ----------------------------------------------------------------------------------------------------------------------
	demo_ind++;
	// generate/adjust demo task components
	var task_SRO_instructions = Object.assign({}, task_SRO)
	task_SRO_instructions.data = { label: "task_SRO_in_mixed_demo12" }

	// generate/adjust demo task components
	var present_gamble_instructions = Object.assign({}, present_gambles)
	present_gamble_instructions.data = { label: "gambleView_in_mixed_demo12" }

	// generate/adjust demo task components
	var choose_gamble_instructions = Object.assign({}, choose_gamble)
	choose_gamble_instructions.data = { label: "gambleChoice_in_mixed_demo12" }

	// randomly shuflle the gambleType pairing (with the SRO trials):
	var demo_mixedTrials_gambleType = settings.integratedDemoTimeLineVariables[integratedDemoTrialsPoints[demo_ind - 1]].map(x => x.gambleType)
	demo_mixedTrials_gambleType = jsPsych.randomization.shuffle(demo_mixedTrials_gambleType)
	settings.integratedDemoTimeLineVariables[integratedDemoTrialsPoints[demo_ind - 1]].map((x, ind) => {
		x.gambleType = demo_mixedTrials_gambleType[ind]
	})

	settings.integratedDemoTimeLineVariables[integratedDemoTrialsPoints[demo_ind - 1]].map((x) => {
		Object.assign(x, {
			blockNum: 0,
			trialNum: 0,
			blockType: 'DEMO_mixed_SRO_gambles',
			blueOutcomeStatus: undefined,
			redOutcomeStatus: undefined,
			key_seq: chosen_seqs[x.planet]
		})
	})

	// use a longer fixation for this part of the demo:
	var extended_fixation = Object.assign({}, fixation);
	extended_fixation.trial_duration = 1000;

	DEMO_trials_timlines[demo_ind] = {
		timeline: [extended_fixation, present_gamble_instructions, task_SRO_instructions, if_respForYellowPlanet, choose_gamble_instructions, if_noRespGamble],
		timeline_variables: settings.integratedDemoTimeLineVariables[integratedDemoTrialsPoints[demo_ind - 1]],
		randomize_order: true
	};

	// ----------------------------------------------------------------------------------------------------------------------


	var ifDemoConditionals = integratedDemoTrialsPoints.map((x, i) => {
		var ind = i + 1
		return {
			timeline: [DEMO_trials_timlines[ind]],
			conditional_function: function (data) {
				var isContinue = Number(jsPsych.data.get().filter({ label: "instructions" }).last(1).select('button_pressed').values[0]) === 1; // check if participant pressed to continue (1)
				if (isContinue && instructions_page == x) {
					return true
				} else {
					return false
				}
			},
		};
	})

	var instructionsLoop = {
		timeline: [instructions, ...ifDemoConditionals],
		loop_function: function (data) {
			var goBack = !Number(jsPsych.data.get().filter({ label: "instructions" }).last(1).select('button_pressed').values[0]); // check if participant pressed to go back (or 'next')
			if (!(instructions_page % settings.n_instruction_pages) && !goBack) { // check if they went over all the pages of the instructions (and they didn't want to go a page back)
				//dom_helper.removeElement('instructionsImage');
				// document.body.style.backgroundColor = "white";
				instructions_page = 1; // initialize it to the original value in case instructions will be carried out again,
				durationToDisableInstructionsButtons = 0
				return false;
			} else if (settings.lastInstructionsPageExplainsDemo && instructions_page === settings.n_instruction_pages - 1 && durationToDisableInstructionsButtons == 0 && !goBack) { // This is to pass the "Demo is coming" when viewing the instructions again (durationToDisableInstructionsButtons == 0 is just used to check if it's not the first round).
				//dom_helper.removeElement('instructionsImage');
				// document.body.style.backgroundColor = "white";
				instructions_page = 1; // initialize it to the original value in case instructions will be carried out again,
			} else {
				if (goBack && instructions_page > 1) {
					instructions_page--
				} else if (!goBack) {
					instructions_page++
				}
				return true;
			}
		}
	};

	// SET TEST:
	//------------------------------------------------------
	var get_ready_for_the_test = {
		data: {
			label: 'get_ready_for_the_test',
		},
		type: 'html-button-response-Adjusted',
		trial_duration: undefined, // no time limit
		choices: ['Start'],
		button_html: '<button id="repeatOrContinueButtons">%choice%</button>',
		timeline: [
			{
				stimulus: `<p id="repeatOrContinueText">We will now ask you a few questions to make sure the instructions are clear.<br><br> \
														A correct answer will be marked in green.\
														An incorrect answer will be marked in orange, followed by an indication of the correct answer in green.<br><br>\
														*ALL* questions must be answered correctly.\
														Otherwise, you'll need to go over the instructions and answer the questions again (and again) until you succeed. \
														In such a case, you would be able to run through the instructions quickly and skip the demo parts (so you can focus on the parts that require clarification).`
			}
		]
	};
	var test_question = {
		data: {
			label: 'test_question',
		},
		type: 'html-button-response-and-feedback_Rani',
		trial_duration: undefined, // no time limit
		timeline: [
			{
				stimulus: '',
				choices: '',
				correct_answer: '',
				on_start: function () {
					this.stimulus = '<p id="test_question_text">' + questions[arrayOfQuestionNumbers[question_index]].question + '</p>'
					this.choices = shuffle([questions[question_number].correct_answer, questions[question_number].distractor_1, questions[question_number].distractor_2, questions[question_number].distractor_3])
					this.choices.unshift(questions.dont_know_answer)
					this.button_html = '<button id="multipleChoiceQuestionsButtons">%choice%</button>'
					this.correct_answer = questions[question_number].correct_answer
				},
				on_finish: function (data) {
					data.correct = data.button_pressed == this.choices.indexOf(questions[question_number].correct_answer); // option B
				}
			},
		]
	};
	var testQuestionsSequenceManager = {
		timeline: [test_question],
		loop_function: function () {
			if (question_index === (n_questions - 1)) {
				// initialize stuff if more rounds of instructions will be run.
				question_index = 0;
				if (questions.toRandomizeQuestions) {
					shuffle(arrayOfQuestionNumbers)
				}
				question_number = arrayOfQuestionNumbers[question_index]
				return false;
			} else {
				question_index++
				question_number = arrayOfQuestionNumbers[question_index]
				return true;
			}
		}
	};

	var post_test_message = {
		data: { label: 'post_test_message' },
		type: 'postTestMessage',
		trial_duration: undefined, // no time limit
		button_label_next: 'Repeat',
		page: '',
		on_start: function (trial) {
			timesGoingOverInstructions++
			// check if there is a single mistake return to start
			const lastTrialIndex = jsPsych.data.get().last().select('trial_index').values[0];
			const relevantData = jsPsych.data.get().filterCustom(x => x.trial_index > lastTrialIndex - n_questions)
			testPassed = !(relevantData.filter({ label: 'test_question', correct: false }).count() > 0)
			if (testPassed) {
				msg = `You answered all questions correctly.<br><br>` +
					`You will now play the real game.<br>` +
					`This means that from now on you can earn REAL MONEY.<br><br>` +
					`Good luck!<br><br>`
				trial.button_label_next = 'Start'
			} else {
				msg = `Not all questions were answered correctly.<br><br>` +
					`You will have to repeat the instructions and answer the questions again.<br><br>` +
					`You can run through them quickly and skip the task demo parts if you wish.<br><br>`
				trial.button_label_next = 'Continue'
				// Initialize outcomes_count:
				outcomes_count = { ice: 0, red: 0, blue: 0, gold: 0, under_ice: [] };
			}
			this.page = '<h2 id="post_test_msg">' + msg + '</h2>'
		}
	};

	// SET THE MAIN LOOP OF THE TUTORIAL:
	//------------------------------------------------------
	completeTutorialLoop = {
		timeline: [instructionsLoop],
		//timeline: [instructionsLoop, get_ready_for_the_test, testQuestionsSequenceManager, post_test_message],
		loop_function: function (data) {
			return false
			if (!testPassed) {
				return true;
			} else {
				var trialData = jsPsych.data.get().values();
				trialData = { ...trialData }; // get the data for the instructions after reducing all the check demo (every 400ms "trials") which can create thousand of trials and make problems when uploading the data.

				var timeElapsed = jsPsych.data.get().filter({ 'label': 'post_test_message' }).last(1).select('time_elapsed').values[0];

				// send the data to the database
				var dataToUpload = {
					'instructions_data': trialData,
					'instructions_summary.completed': true,
					'instructions_summary.timesGoingOverInstructions': timesGoingOverInstructions,
					'instructions_summary.time_elapsed': timeElapsed,
					'instructions_summary.end_time': new Date(),
				};
				var noSuccessObj = { in: 'completeTutorialLoop' };

				return false;
			}
		}
	};

	return completeTutorialLoop;
};
