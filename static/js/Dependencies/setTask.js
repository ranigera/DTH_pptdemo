// ---------------------------------------------------------------------------------------
// trial-related functions:
// ---------------------------------------------------------------------------------------
// function to get outcome_count for the SRO task (i.e., outcome/reward count status):
function getOutcomeCountForSROtask(last_SRO_trial_data, curr_blockNum) {
    // check if outcome_count was already defined:
    if (!!last_SRO_trial_data || (curr_blockNum == 0 && typeof outcomes_count !== 'undefined')) { // first part is for the regular trials | the second part is for the demo trials.
        return outcomes_count
    } else {
        outcomes_count = { ice: 0, red: 0, blue: 0, gold: 0, under_ice: [] };
        return outcomes_count
    }
}

function createGambleHTML(trial_gambles) {
    var chanceWinningTop = Math.round(trial_gambles[0][1] * 100);
    var chanceLosingTop = 100 - chanceWinningTop;
    var chanceWinningBottom = Math.round(trial_gambles[1][1] * 100);
    var chanceLosingBottom = 100 - chanceWinningBottom

    return '' +
        `<div id="gamblesWrapper">` +
        `<img class="full_bg_image" src="${space}" >` +
        `<img class="galaxy upper_galaxy" src="${galaxy}"></img>` +
        `<img class="galaxy lower_galaxy" src="${galaxy}"></img>` +
        `<div id="gambleFrames">` +
        `   <div id="sumFrameDiv" class="sumFrame sumFrameTop"></div>` +
        `   <div id="probBarDiv" class="probBar upper_probBar">` +
        `      <div id="probBarWinSide" class="probBarWinSide" style="width: ${chanceWinningTop}%;"></div>` +
        `      <div id="probBarLoseSide" class="probBarLoseSide" style="width: ${chanceLosingTop}%;"></div>` +
        `   </div>` +
        `   <div id="sumFrameDiv" class="sumFrame sumFrameBottom"></div>` +
        `   <div id="probBarDiv" class="probBar lower_probBar">` +
        `      <div id="probBarWinSide" class="probBarWinSide" style="width: ${chanceWinningBottom}%;"></div>` +
        `      <div id="probBarLoseSide" class="probBarLoseSide" style="width: ${chanceLosingBottom}%;"></div>` +
        `   </div>` +
        `</div>` +
        `<div id="gambles_text">` +
        `<span class="gamble_txt gamble_text_upper_amount"> $${trial_gambles[0][0]}</span>` +
        `<span class="gamble_txt gamble_text_lower_amount"> $${trial_gambles[1][0]}</span>` +
        `</div>` +
        `<img id="flying_spaceship" class="hidden" src="${flying_spaceship}"></img>` +
        //<img class="gold_small left_gamble" src="${gold}"></img>
        `</div>` +
        '<div id="arrows">' +
        `<img src="${arrow_left}" id="left_arrow" class="arrow left_arrow hidden">` +
        `<img src="${arrow_right}" id="right_arrow" class="arrow right_arrow hidden">` +
        '</div>'
}

function create_SRO_HTML(planet, key_seq, outcomes_count) {
    var cover_1 = settings.SRO_task.key_tool_cover_mapping[key_seq[0]].cover;
    var cover_2 = settings.SRO_task.key_tool_cover_mapping[key_seq[1]].cover;
    var cover_3 = settings.SRO_task.key_tool_cover_mapping[key_seq[2]].cover;
    return '' +
        `<div id="SRO_Wrapper">` +
        `<img class="full_bg_image" src="${space}" >` +
        `<img class="planet" src="${eval(planet)}">` +
        `<img class="ground_hole" src="${ground_hole}">` +
        `<img id="cover3" class="cover" src="${eval('cover_' + cover_3)}">` +
        `<img id="cover2" class="cover" src="${eval('cover_' + cover_2)}">` +
        `<img id="cover1" class="cover" src="${eval('cover_' + cover_1)}">` +
        `<div id="tool_bar_wrapper">` +
        `<img id="tool_bar_shovel" class="tool_in_bar" src="${tool_shovel}">` +
        `<img id="tool_bar_saw" class="tool_in_bar" src="${tool_saw}">` +
        `<img id="tool_bar_jack_hammer" class="tool_in_bar" src="${tool_jack_hammer}">` +
        '</div>' +
        `<img id="SRO_outcome" class="hidden" src="">` +
        `<img id="shovel" class="tool_in_use tool_in_use_anim hidden" src="${tool_shovel}">` +
        `<img id="saw" class="tool_in_use tool_in_use_anim hidden" src="${tool_saw}">` +
        `<img id="jack_hammer" class="tool_in_use tool_in_use_anim hidden" src="${tool_jack_hammer}">` +
        `<h1 id="cost_indicator_1_" class="cost_indicator goUp hidden">-${settings.SRO_task.action_cost}</h1>` +
        `<div id="reward_bar_wrapper">` +
        `<img id="ice_reward" class="reward_in_bar" src="${outcome_ice}">` +
        `<p id="ice_reward_sum" class="bar_sums">${outcomes_count.ice}</p>` +
        `<img id="red_reward" class="reward_in_bar" src="${outcome_red}">` +
        `<p id="red_reward_sum" class="bar_sums">${outcomes_count.red}</p>` +
        `<img id="blue_reward" class="reward_in_bar" src="${outcome_blue}">` +
        `<p id="blue_reward_sum" class="bar_sums">${outcomes_count.blue}</p>` +
        `<img id="gold_reward" class="reward_in_bar" src="${gold}">` +
        `<p id="gold_reward_sum" class="bar_sums">${outcomes_count.gold}</p>` +
        '</div>' +
        '</div>'
}

function create_summary_HTML(outcomes_count) {
    return '' +
        `<div id="Summary_Wrapper">` +
        `   <img class="full_bg_image" src="${space}" >` +
        //`<img class="planet" src="${eval(planet)}">` +
        `   <div id="communication_box">` +
        `       <h1 id="summary_operation" class="summary_text text_gradual_appear hidden"></h1>` +
        `       <h1 id="summary_result" class="summary_text text_gradual_appear hidden"></h1>` +
        '   </div>' +
        `   <div id="reward_summary_wrapper">` +
        `       <div id="SRO_summary_box" class="hidden">` +
        `       </div>` +
        `       <div id="SRO_summary_continue_box" class="hidden">` +
        `       </div>` +
        `       <div id="reward_summary_line_ice" class="reward_summary_line">` +
        `           <img id="ice_reward" class="reward_in_summary" src="${outcome_ice}">` +
        `           <div class="summary_sums">` +
        `               <p id="ice_reward_sum" class="">${outcomes_count.ice}</p>` +
        '           </div>' +
        `           <img id="near_ice_red" class="near_ice_uncovered_outcome" src="${outcome_red}">` +
        `           <img id="near_ice_blue" class="near_ice_uncovered_outcome" src="${outcome_blue}">` +
        `           <img id="near_ice_no_win" class="near_ice_uncovered_outcome" src="${outcome_no_win}">` +
        `           <div id="near_sums_change_ice" class="near_sums_change">` +
        `               <p id="near_ice_reward_change" class=""></p>` +
        '           </div>' +
        '       </div>' +
        `       <div id="reward_summary_line_red"class="reward_summary_line">` +
        `           <img id="red_reward" class="reward_in_summary" src="${outcome_red}">` +
        `           <div class="summary_sums">` +
        `               <p id="red_reward_sum" class="">${outcomes_count.red}</p>` +
        '           </div>' +
        `           <div id="near_sums_change_red" class="near_sums_change">` +
        `               <p id="near_red_reward_change" class=""></p>` +
        '           </div>' +
        '       </div>' +
        `       <div id="reward_summary_line_blue" class="reward_summary_line">` +
        `           <img id="blue_reward" class="reward_in_summary" src="${outcome_blue}">` +
        `           <div class="summary_sums">` +
        `               <p id="blue_reward_sum" class="">${outcomes_count.blue}</p>` +
        '           </div>' +
        `           <div id="near_sums_change_blue" class="near_sums_change">` +
        `               <p id="near_blue_reward_change" class=""></p>` +
        '           </div>' +
        '       </div>' +
        `       <div id="reward_summary_line_gold" class="reward_summary_line">` +
        `           <img id="gold_reward" class="reward_in_summary" src="${gold}">` +
        `           <div class="summary_sums">` +
        `               <p id="gold_reward_sum" class="">${outcomes_count.gold}</p>` +
        '           </div>' +
        `           <div id="near_sums_change_gold" class="near_sums_change">` +
        `               <p id="near_gold_reward_change" class=""></p>` +
        '           </div>' +
        '       </div>' +
        '    </div>' +
        '</div>'
}

function create_consumption_test_HTML(outcomes_count) {
    return '' +
        `<div id="consumption_test" class="">` +
        `<img id="space_bg" class="full_bg_image openning hidden" src="${space}" >` +
        `<img id="consump_test_bg" class="openning hidden" src=${meteor_shower} />` +
        `<img id="CT_rock" class="CT_Element hidden" src=${CT_outcome_no_win} />` +
        `<img id="CT_red_gem" class="CT_Element hidden" src=${CT_outcome_red} />` +
        `<img id="CT_blue_gem" class="CT_Element hidden" src=${CT_outcome_blue} />` +
        `<img id="CT_ice_object" class="CT_Element hidden" src=${CT_outcome_ice} />` +
        ` <p id="time_left_counter" class="CT_text"></p>` +
        ` <p id="CT_goodbye_message" class="CT_text"></p>` +
        `<h1 id="cost_indicator_CT_" class="cost_indicator_CT goUp_CT hidden">-${settings.consumptionTest.action_cost}</h1>` +
        `<div id="reward_bar_wrapper_CT">` +
        `<img id="ice_reward" class="reward_in_bar" src="${outcome_ice}">` +
        `<p id="ice_reward_sum" class="bar_sums">${outcomes_count.ice}</p>` +
        `<img id="red_reward" class="reward_in_bar" src="${outcome_red}">` +
        `<p id="red_reward_sum" class="bar_sums">${outcomes_count.red}</p>` +
        `<img id="blue_reward" class="reward_in_bar" src="${outcome_blue}">` +
        `<p id="blue_reward_sum" class="bar_sums">${outcomes_count.blue}</p>` +
        `<img id="gold_reward" class="reward_in_bar" src="${gold}">` +
        `<p id="gold_reward_sum" class="bar_sums">${outcomes_count.gold}</p>` +
        '</div>' +
        `</div>`
}

function create_gambleLottery_HTML(chosen_gambles) {
    var n_gambles = chosen_gambles.length;
    var galaxies_html = '';
    for (var i = 0; i < n_gambles; i++) {
        if (!chosen_gambles[i]) {
            galaxies_html += ` ` +
                `<img id="smallGalaxy${i + 1}" class="galaxy_small" src="${galaxy}"></img>` +
                // `<img id="frame${i + 1}" class="gamble_frame_small" src="${gamble_frame}"></img>` +
                `<span id="noChoice${i + 1}" class="gamble_txt_small noChoiceTxt"> No choice </span>`
        } else {
            var gamble_prob_win = Math.round(chosen_gambles[i][1] * 100);
            var gamble_prob_lose = 100 - gamble_prob_win;
            var gamble_sum = chosen_gambles[i][0];
            galaxies_html += ` ` +
                `<img id="smallGalaxy${i + 1}" class="galaxy_small" src="${galaxy}"></img>` +
                // `<img id="frame${i + 1}" class="gamble_frame_small" src="${gamble_frame}"></img>` +

                `<div id="gambleFrames">` +
                `   <div id="sumFrameDiv${i + 1}" class="sumFrame_small"></div>` +
                `   <div id="probBarDiv${i + 1}" class="probBar_small">` +
                `      <div id="probBarWinSide" class="probBarWinSide" style="width: ${gamble_prob_win}%;"></div>` +
                `      <div id="probBarLoseSide" class="probBarLoseSide" style="width: ${gamble_prob_lose}%;"></div>` +
                `   </div>` +
                `</div>` +
                `<div id="gambles_text">` +
                // `<span id="gambleProb${i + 1}" class="gamble_txt_small gamble_text_upper_chance_small"> ${gamble_prob_win}% </span>` +
                `<span id="GambleSum${i + 1}" class="gamble_txt_small gamble_text_upper_amount_small"> $${gamble_sum}</span>`
        }
    }
    return '' +
        `<div id="Lottery_Wrapper">` +
        `<div id="communication_box_lottery">` +
        `<h1 id="summary_operation" class="summary_text text_gradual_appear hidden"></h1>` +
        `<h1 id="summary_result" class="summary_text text_gradual_appear hidden"></h1>` +
        '</div>' +
        `<img class="full_bg_image" src="${space}" >` +
        galaxies_html +
        `<img id="flying_spaceship" class="hidden" src="${flying_spaceship}"></img>` +
        `<div id="lotteryBarDiv" class="lotteryBar hidden">` +
        `   <div id="winSide"><p id="winTxt" class="winLoseTxt hidden">WIN</p></div>` +
        `   <div id="loseSide"><p id="loseTxt" class="winLoseTxt hidden">NO WIN</p></div>` +
        `   <img id="moneyBagId" class="money_bag hidden" src="${money_bag}"></img>` +
        `   <p id="lotteryBarBigText" class="hidden"></p>` +
        `</div>` +
        //<img class="gold_small left_gamble" src="${gold}"></img>
        `</div>`
}

function save_trial_data() {
    var blockNum = jsPsych.timelineVariable("blockNum")();
    var trialNum = jsPsych.timelineVariable("trialNum")();
    var blockType = jsPsych.timelineVariable("blockType")();
    // prepare trial data for saving
    var trialData = jsPsych.data.get().filter({ blockNum: blockNum, trialNum: trialNum }).values() // get the data for the instructions after reducing all the check demo (every 400ms "trials") which can create thousand of trials and make problems when uploading the data.
    // trialData = { ...trialData } // get the data for the instructions after reducing all the check demo (every 400ms "trials") which can create thousand of trials and make problems when uploading the data.

    var dataToUpload = {};
    dataToUpload.blockType = blockType;

    // pre block msg
    var pre_block_msg_data = trialData.filter(x => x.label == 'pre_block_msg')[0];
    if (!!pre_block_msg_data) {
        dataToUpload.pre_block_msg = {
            duration: pre_block_msg_data.duration,
            key_press_info: pre_block_msg_data.key_press_info,
            startTime: pre_block_msg_data.startTime,
            time_elapsed: pre_block_msg_data.time_elapsed,
        }
    }
    // fixation
    var fixation_data = trialData.filter(x => x.label == 'fixation')[0];
    dataToUpload.fixation = {
        duration: fixation_data.duration,
        key_press_info: fixation_data.key_press_info,
        startTime: fixation_data.startTime,
        time_elapsed: fixation_data.time_elapsed,
    }
    // gambles
    var choose_gamble_data = trialData.filter(x => x.label == 'gambles' && x.isChoiceTrial)[0];
    if (!!choose_gamble_data) {
        dataToUpload.gamble = {
            gambles: choose_gamble_data.gambles,
            gamble_type: choose_gamble_data.gamble_type,
            chosen_gamble: choose_gamble_data.chosen_gamble,
            choice_rt: choose_gamble_data.choice_rt,
            choice_key: choose_gamble_data.choice_key,
            chosen_direction: choose_gamble_data.chosen_direction,
            chosen_location: choose_gamble_data.chosen_location,
            choose_gamble_info: {
                duration: choose_gamble_data.duration,
                key_press_info: choose_gamble_data.key_press_info,
                startTime: choose_gamble_data.startTime,
                time_elapsed: choose_gamble_data.time_elapsed,
            },
        }
    }
    // add the view gamble data (if it is a dual task)
    var view_gamble_data = trialData.filter(x => x.label == 'gambles' && !x.isChoiceTrial)[0];
    if (!!view_gamble_data) {
        dataToUpload.gamble.view_gamble_info = {
            duration: view_gamble_data.duration,
            key_press_info: view_gamble_data.key_press_info,
            startTime: view_gamble_data.startTime,
            time_elapsed: view_gamble_data.time_elapsed,
        }
    }
    // no resp in gamble msg
    var no_respGamble_msg_data = trialData.filter(x => x.label == 'noRespGambleMsg')[0];
    if (!!no_respGamble_msg_data) {
        dataToUpload.no_respGamble_msg = {
            duration: no_respGamble_msg_data.duration,
            key_press_info: no_respGamble_msg_data.key_press_info,
            startTime: no_respGamble_msg_data.startTime,
            time_elapsed: no_respGamble_msg_data.time_elapsed,
        }
    }
    // SRO:
    var SRO_data = trialData.filter(x => x.label == 'task_SRO')[0];
    if (!!SRO_data) {
        dataToUpload.SRO = {
            stimType: SRO_data.stimType,
            rewardType: SRO_data.rewardType,
            isHiddenOutcome: SRO_data.isHiddenOutcome,
            activeManipulation: SRO_data.activeManip,
            sequenceCompleted: SRO_data.sequenceCompleted,
            isWin: SRO_data.isWin,
            total_cost: SRO_data.total_cost,
            outcomes_count: SRO_data.outcomes_count,
            keyPressSummary: SRO_data.keyPressSummary,

            duration: SRO_data.duration,
            key_press_info: SRO_data.key_presss_info,
            startTime: SRO_data.startTime,
            time_elapsed: SRO_data.time_elapsed,
        }
    }
    // SRO block summary:
    var block_summary_data = trialData.filter(x => x.label == 'block_Summary')[0];
    if (!!block_summary_data) {
        dataToUpload.block_summary = {
            outcomes_count: block_summary_data.outcomes_count,

            duration: block_summary_data.duration,
            key_press_info: block_summary_data.key_press_info,
            startTime: block_summary_data.startTime,
            time_elapsed: block_summary_data.time_elapsed,
        }
    }
    // manipulation:
    var manipulation_data = trialData.filter(x => x.label == 'manipulation')[0];
    if (!!manipulation_data) {
        dataToUpload.manipulation = {
            manipStim: manipulation_data.manipStim,
            manipulationType: manipulation_data.manipulation,
            confirmation_code1: manipulation_data.confirmation_code1,
            confirmation_code2: manipulation_data.confirmation_code2,
            attempts_to_submit_info: manipulation_data.attempts_to_submit_info,

            mouseMove_events: manipulation_data.mouseMove_events,
            mousePress_events: manipulation_data.mousePress_events,

            duration: manipulation_data.duration,
            key_press_info: manipulation_data.key_press_info,
            startTime: manipulation_data.startTime,
            time_elapsed: manipulation_data.time_elapsed,
        }
    }
    // get ready to consumption test msg
    var CT_get_ready_msg_data = trialData.filter(x => x.label == 'getReadyConsumptionTest')[0];
    if (!!CT_get_ready_msg_data) {
        dataToUpload.CT_get_ready_msg = {
            approving_message_info: CT_get_ready_msg_data.approving_message_info,

            mouseMove_events: CT_get_ready_msg_data.mouseMove_events,
            mousePress_events: CT_get_ready_msg_data.mousePress_events,

            duration: CT_get_ready_msg_data.duration,
            key_press_info: CT_get_ready_msg_data.key_press_info,
            startTime: CT_get_ready_msg_data.startTime,
            time_elapsed: CT_get_ready_msg_data.time_elapsed,
        }
    }
    // consumption test:
    var CT_data = trialData.filter(x => x.label == 'consumptionTest')[0];
    if (!!CT_data) {
        dataToUpload.CT = {
            blue_gem_count: CT_data.blue_gem_count,
            CT_Elements_state: CT_data.CT_Elements_state,
            CT_finish_status: CT_data.CT_finish_status,
            CT_hits_count: CT_data.CT_hits_count,
            CT_hits_events: CT_data.CT_hits_events,
            CT_init_data: CT_data.CT_init_data,
            CT_misses_count: CT_data.CT_misses_count,
            ice_object_count: CT_data.ice_object_count,
            red_gem_count: CT_data.red_gem_count,
            rock_count: CT_data.rock_count,

            mouseMove_events: CT_data.mouseMove_events,

            startTime: CT_data.startTime,
            time_elapsed: CT_data.time_elapsed,
        }
    }
    // SRO task summary:
    var task_summary_data = trialData.filter(x => x.label == 'SRO_task_Summary')[0];
    if (!!task_summary_data) {
        dataToUpload.task_summary = {
            moneyWonGold: task_summary_data.moneyWonGold,
            goldUnitWorth: task_summary_data.goldUnitWorth,
            outcomes_count: task_summary_data.outcomes_count,

            duration: task_summary_data.duration,
            key_press_info: task_summary_data.key_press_info,
            startTime: task_summary_data.startTime,
            time_elapsed: task_summary_data.time_elapsed,
        }
    }
    // galaxy Lottery
    var galaxyLottery_data = trialData.filter(x => x.label == 'resolve_gambles')[0];
    if (!!galaxyLottery_data) {
        dataToUpload.galaxyLottery = {
            chosenGalaxyIndex: galaxyLottery_data.chosenGalaxyIndex,
            chosenGamble: galaxyLottery_data.chosenGamble,
            lottery_result: galaxyLottery_data.lottery_result,
            wonLottery: galaxyLottery_data.wonLottery,
            moneyWonLottery: galaxyLottery_data.moneyWonLottery,

            duration: galaxyLottery_data.duration,
            key_press_info: galaxyLottery_data.key_press_info,
            startTime: galaxyLottery_data.startTime,
            time_elapsed: galaxyLottery_data.time_elapsed,
        }
    }

    // send the data to the database
    var dataToUpload = { [`taskData_b${blockNum}_t${trialNum}`]: dataToUpload };
    var noSuccessObj = { in: 'saveTrialData', blockNum: blockNum, trialNum: trialNum };
}


var buildTask = function (group, gambles, taskTimeline_var, manipulation_map_by_block, gold_unit_worth) {

    // ***************************************************************************************
    // Build TASK COMPONENTS and produce the task timeline  :
    // ***************************************************************************************

    // --------------------------------------------------------
    // General task components:
    // --------------------------------------------------------
    saveTrialData = {
        type: 'call-function',
        func: save_trial_data,
        data: { label: "saveTrialData" },
    }

    var cursor_off = {
        type: 'call-function',
        func: function () {
            document.body.style.cursor = "none";
        },
        data: { label: "cursorOff" },
    }

    var cursor_on = {
        type: 'call-function',
        func: function () {
            document.body.style.cursor = "auto";
        },
        data: { label: "cursorOn" },
    }

    disable_scrolling = {
        type: 'call-function',
        func: function () {
            document.body.style.overflow = "hidden";
        },
        data: { label: "disableScrolling" },
    }

    enable_scrolling = {
        type: 'call-function',
        func: function () {
            document.body.style.overflow = "auto";
        },
        data: { label: "enableScrolling" },
    }

    go_fullscreen = {
        type: "fullscreen",
        fullscreen_mode: true,
        message: "<p>The game will switch to full screen mode when you press the button below</p>",
        data: { label: "goFullscreen" },
    };

    fixation = {
        type: "html-keyboard-response-timedStim",
        stimulus: function () {
            let htmlstr = '<body><div class="centered fixation"><p>  +  </p></div>';
            return htmlstr
        },
        trial_duration: settings.general.fixation_duration,
        response_ends_trial: false,
        data: { label: "fixation" },
    };

    // ----------------------------------------------------------------
    // DUAL TASK TRIALS
    // ----------------------------------------------------------------
    present_gambles = {
        type: "html-keyboard-response-Gambles",
        curr_trial_gambles: function () {
            trial_gambles = gambles[jsPsych.timelineVariable("gambleType")()].sampleWithoutReplacement();
            trial_gambles.shuffle()
            return { 'top': trial_gambles[0], 'bottom': trial_gambles[1] }
        },
        stimulus: function () {
            return createGambleHTML(trial_gambles)
        },
        trial_duration: settings.gambles.gambles_in_dual_presentation_duration,
        response_ends_trial: false,
        data: { label: "gambles", sub_label: "present_gambles" },
    };

    choose_gamble = {
        type: "html-keyboard-response-Gambles",
        choices: settings.gambles.possibleResponseKeys,
        on_start: function (trial) {
            trial.curr_trial_gambles = { 'top': trial_gambles[0], 'bottom': trial_gambles[1] }
        },
        stimulus: function () {
            return createGambleHTML(trial_gambles)
        },
        trial_duration: settings.gambles.gambles_in_dual_choice_duration,
        response_ends_trial: true, // CHANGE LATER ****
        present_arrows: true,
        arrows_latency: settings.gambles.arrows_latency,
        time_from_choice_to_finish: settings.gambles.time_from_choice_to_finish,
        data: { label: "gambles", sub_label: "choose_gamble" },
    };

    task_SRO = {
        type: "key-sequence_SRO_Trials",
        outcomes_count: function () {
            return getOutcomeCountForSROtask(jsPsych.data.get().filter({ label: "task_SRO" }).last(1).values()[0], jsPsych.timelineVariable('blockNum')())
        },
        stimulus: function () {
            return create_SRO_HTML(jsPsych.timelineVariable("planet")(), jsPsych.timelineVariable("key_seq")(), outcomes_count)
        },
        stimType: jsPsych.timelineVariable("planet"),
        seq_keys: jsPsych.timelineVariable("key_seq"),
        action_cost: settings.SRO_task.action_cost,
        rewardType: jsPsych.timelineVariable("possibleRewardType"),
        rewardProb: jsPsych.timelineVariable("rewardProb"),
        isHiddenOutcome: jsPsych.timelineVariable("isHiddenOutcome"),
        minOutcomePresentatinoTime: settings.SRO_task.minOutcomePresentatinoTime,
        trial_duration: settings.SRO_task.trial_duration,
        timeFromEndToStopBeingReactive: settings.SRO_task.timeFromEndToStopBeingReactive,
        response_ends_trial: false,
        data: { label: "task_SRO" },
        on_finish: function (data) {
            var activeManip = null;
            // get the current planet color
            var currPlanetColor = jsPsych.timelineVariable("planet")().split("_")[1];
            var blockOfTheRewardManipulation = Object.keys(manipulation_map_by_block).filter(x => manipulation_map_by_block[x].stim == currPlanetColor).map(Number);
            if (!!blockOfTheRewardManipulation.length) {
                var previouslyActivatedManipulationBlocks = blockOfTheRewardManipulation.filter(x => jsPsych.timelineVariable('blockNum')() >= x);
                if (!!previouslyActivatedManipulationBlocks.length) {
                    var relevantManip = manipulation_map_by_block[previouslyActivatedManipulationBlocks[previouslyActivatedManipulationBlocks.length - 1]];
                    activeManip = relevantManip.manipulation;
                }
            }
            data.activeManip = activeManip;
        },
    };

    // ----------------------------------------------------------------
    // GAMBLE ONLY trials
    // ----------------------------------------------------------------
    present_and_choose_gamble = {
        type: "html-keyboard-response-Gambles",
        choices: settings.gambles.possibleResponseKeys,
        curr_trial_gambles: function () {
            trial_gambles = gambles[jsPsych.timelineVariable("gambleType")()].sampleWithoutReplacement();
            trial_gambles.shuffle()
            return { 'top': trial_gambles[0], 'bottom': trial_gambles[1] }
        },
        stimulus: function () {
            return createGambleHTML(trial_gambles)
        },
        trial_duration: settings.gambles.gambles_in_single_duration(),
        response_ends_trial: true,
        present_arrows: true,
        arrows_latency: settings.gambles.arrows_latency,
        time_from_choice_to_finish: settings.gambles.time_from_choice_to_finish,
        data: { label: "gambles", sub_label: "present_and_choose_gamble" },
    };

    // --------------------------------------------------------
    // (DUAL) BLOCK SUMMARY & MANIPULATIONS & CONSUNMPTION TEST
    // --------------------------------------------------------
    block_SRO_summary = {
        type: "html-keyboard-response-Summary",
        choices: [jsPsych.pluginAPI.convertKeyCharacterToKeyCode('space')],
        on_start: function (trial) {
            trial.outcomes_count = outcomes_count
        },
        stimulus: function () {
            return create_summary_HTML(outcomes_count)
        },
        rewardWorth: settings.SRO_task.rewardWorth,
        response_ends_trial: true,
        trial_duration: null,
        data: { label: "block_Summary" },
    };

    SRO_manipulation = {
        type: "survey-html-form-valueManipulation",
        on_start: function (trial) {
            // get 3 lower case random letters where each letter is unique:
            trial.confirmation_code1 = settings.text.createConfirmationCode()
            trial.confirmation_code2 = settings.text.createConfirmationCode()
        },
        manip_info: function () { return manipulation_map_by_block[jsPsych.timelineVariable('blockNum')() + 1] },
        preamble: function () {
            var manip_info = manipulation_map_by_block[jsPsych.timelineVariable('blockNum')() + 1];
            // var manip_message = settings.
            return `<div id="manip_message_images">` +
                `<img class="full_bg_image" src="static/images/assets/space.png">` +
                `<img class="manip_image dance" src="${eval('planet_' + manip_info.stim)}">` +
                `<img id="astronaut" class="astronaut_anim hidden" src=${eval('astronaut_' + manip_info.stim)}>` +
                `<img id="astronaut_spaceship" class="astro_spaceship land_on_plant hidden" src=${eval(`spaceship_${manip_info.stim}`)}>` +
                `<img id="astronaut_spaceship_fire" class="astro_spaceship land_on_plant hidden" src=${eval(`spaceship_${manip_info.stim}_fire`)}>` +
                `</div>`
        },
        html: function () {
            var manip_info = manipulation_map_by_block[jsPsych.timelineVariable('blockNum')() + 1];
            return '' +
                `<div id="manip_message_box" class="hidden">` +
                `<div id="manip_message_text">` +
                `<p id="textMainMSG" class="hidden">The astronaut on the <b>${manip_info.stim.toUpperCase()} planet</b> has an <b>IMPORTANT MESSAGE!</b></p>` +
                `<p id="confirmManipMsg" class="appearGraduallyAnim hidden">Type '[CONFIRMATION_CODE_PLACEHOLDER_1]' to view the message.</p>` +
                '<p id="inputBox" class="appearGraduallyAnim hidden"><input id="insideInputBox" name="code_entered" type="text" autocomplete="off"/></p>' +
                '<input id="formButton_1" type="submit" class="jspsych-btn jspsych-survey-html-form msgConfirmationButton appearGraduallyAnim hidden" value="Continue"></input>' +
                `</div>` +
                `</div>` +
                `<div id="astronaut_message_box" class="hidden">` +
                `<div id="left-point" class="hidden"></div>` +
                `<div id="astronaut_message_text">` +
                `<p id="astronaut_textMainMSG_1" class="hidden">I have to leave the <b>${manip_info.stim.toUpperCase()} planet</b> now.</b></p>` +
                `<p id="astronaut_textMainMSG_2" class="hidden">You will <b>NOT</b> be able to sell <b>${manip_info.stim.toUpperCase()} gems</b> from this </p>` +
                `<p id="astronaut_textMainMSG_3" class="hidden">moment onwards!</p>` +
                `<p id="astronaut_confirmManipMsg" class="appearGraduallyAnim hidden">To confirm that you have read this message and continue type '[CONFIRMATION_CODE_PLACEHOLDER_2]'</p>` +
                '<p id="astronaut_inputBox" class="appearGraduallyAnim hidden"><input id="astronaut_insideInputBox" name="code_entered" type="text" autocomplete="off"/></p>' +
                '<input id="formButton_2" type="submit" class="jspsych-btn jspsych-survey-html-form astronaut_msgConfirmationButton appearGraduallyAnim hidden" value="Continue"></input>' +
                `</div>` +
                `</div>` +
                `<div id="summary_message_box" class="hidden">` +
                `<div id="summary_message_text">` +
                `<p id="summary_textMainMSG_1" class="hidden"><b>The astronaut on the ${manip_info.stim.toUpperCase()} planet HAS LEFT.</b></p>` +
                `<p id="summary_textMainMSG_2" class="hidden"><b>${manip_info.stim.toUpperCase()} gems</b>, no matter where they are found (whether in METEOR</p>` +
                `<p id="summary_textMainMSG_3" class="hidden">SHOWERS or on the ${manip_info.stim.toUpperCase()} PLANET), can NO longer earn you gold!</p>` +
                `<button id="summaryButton" type="button" class="jspsych-btn jspsych-survey-html-form summary_msgConfirmationButton appearGraduallyAnim hidden">Continue</button>` +
                `</div>` +
                `</div>`
        },
        data: { label: "manipulation" },
    };

    get_ready_consumption_test = {
        type: "survey-html-form-Message",
        preamble: function () {
            return `<div id="manip_message_images">` +
                `<img class="full_bg_image" src="static/images/assets/space.png">` +
                `</div>`
        },
        html: function () {
            return `<div id="consump_message_box">` +
                `<div id="manip_message_text">` +
                `<p>You are approaching a meteor shower.<br>You will have ${settings.consumptionTest.duration} seconds during which you can collect ` +
                `any item on the screen by clicking on it (using your mouse).<br><br> Remember: TO EARN GOLD (real money) YOU NEED TO BE ABLE TO SELL ` +
                `THE GEMS.<br><br>Each attempt (mouse click) COSTS ${settings.consumptionTest.action_cost} gold units.</p>` +
                `<img id="mini_image_meteor_shower" src=${meteor_shower_w_bg} />` +
                `<p id="consump_confirmMsg">Click 'Start' once you are ready'.</p>` +
                '<input type="submit" class="jspsych-btn jspsych-survey-html-form consump_startButton" value="Start"></input>' +
                `</div>` +
                `</div>`
        },
        data: { label: "getReadyConsumptionTest" },
    };

    consumption_test = {
        type: 'call-function-ConsumptionTest',
        func: function (done) {
            run_consumption_test(settings.consumptionTest, outcomes_count, done)
        },
        async: true,
        on_start: function (trial) {
            trial.outcomes_count = outcomes_count
        },
        stimulus: function () {
            return create_consumption_test_HTML(outcomes_count)
        },
        data: { label: "consumptionTest" },
    }

    // Conditional for SRO manipulations:
    var if_SRO_manipulation = {
        timeline: [cursor_on, SRO_manipulation, get_ready_consumption_test, consumption_test],
        conditional_function: function () {
            // return true // *** for debugging
            return Object.keys(manipulation_map_by_block).map(Number).includes(jsPsych.timelineVariable('blockNum')() + 1)
        }
    };

    var if_independentConsumptionTest = {
        timeline: [cursor_on, get_ready_consumption_test, consumption_test],
        conditional_function: function () {
            // return true // *** for debugging
            return settings.general.blockAssignment_by_group[group].independentConsumptionTest_blocks.includes(jsPsych.timelineVariable('blockNum')())
        }
    };

    // --------------------------------------------------------
    // END of task SUMMARY & LOTTERY:
    // --------------------------------------------------------
    gamble_lottery = {
        type: "html-keyboard-response-ResolveGambles",
        choices: [jsPsych.pluginAPI.convertKeyCharacterToKeyCode('space')],
        gamble_choices: function () {
            return jsPsych.data.get().filter({ label: "gambles", isChoiceTrial: true }).values().map(x => x.chosen_gamble)
        },
        stimulus: function () {
            return create_gambleLottery_HTML(jsPsych.data.get().filter({ label: "gambles", isChoiceTrial: true }).values().map(x => x.chosen_gamble))
        },
        response_ends_trial: true,
        trial_duration: null,
        data: { label: "resolve_gambles" },
    };

    endOfTask_SRO_summary = Object.assign({}, block_SRO_summary)
    endOfTask_SRO_summary.final_summary = true
    endOfTask_SRO_summary.goldUnitWorth = gold_unit_worth
    endOfTask_SRO_summary.maxDollarsInSRO_task = settings.SRO_task.maxDollarsInSRO_task
    endOfTask_SRO_summary.data = { label: "SRO_task_Summary" }

    // made only for debugging purposes:
    // var ifGameLottery = {
    //     timeline: [endOfTask_SRO_summary, gamble_lottery],
    //     conditional_function: function () {
    //         return jsPsych.data.get().filter({ label: "gambles", isChoiceTrial: true }).values().length > 2
    //     }
    // }

    // --------------------------------------------------------
    // MESSAGES DURING THE TASK & DATA HANDLING:
    // --------------------------------------------------------
    var blockTypeMessage = {
        type: "html-keyboard-response-timedStim",
        choices: [jsPsych.pluginAPI.convertKeyCharacterToKeyCode('space')],
        stimulus: function () {
            var blockType = jsPsych.timelineVariable('blockType')()
            if (blockType == 'dual') {
                var msg = 'be visiting planets and choose between galaxies'
                var img = galaxies_and_planets_symbols
                var continue_msg = `<p>Press the spacebar when you\'re ready to start.</p>`
            } else if (blockType == 'SRO_only') {
                var msg = `have a few trials that include ONLY planet visiting<br>` +
                    `(without galaxy choices)`
                var img = planets_symbol
                var continue_msg = `<p>Press the spacebar when you\'re ready to start.</p>`
            } else if (blockType == 'gambles_only') {
                var msg = `have a few trials that include ONLY galaxy choices<br>` +
                    `(without visiting planets in between).<br><br>` +
                    `You will have ${Number((settings.gambles.gambles_in_single_duration() / 1000).toFixed(1))} seconds to make your choice`
                var img = galaxies_symbol
                // var continue_msg = `<p>To start, press the first digit indicating the time given for choices in the next round and then the spacebar.</p>`
                var continue_msg = `<p>To start, press the key indicating the number of seconds given for choices in the upcoming round (as detailed above) and then the spacebar.</p>`
            }
            return `<div class="blockStart"><p>You will now ${msg}.</p>` +
                `<img class="blockStartImg" src="${img}"></img>${continue_msg}</div>`;
        },
        demandSpecialConfirmation: function () {
            return jsPsych.timelineVariable('blockType')() == 'gambles_only'
        },
        confirmationCharacterIfRequired: (settings.gambles.gambles_in_single_duration() / 1000).toFixed(1)[0],
        response_ends_trial: true,
        data: { label: "pre_block_msg" },
    };

    var noRespGambleMsg = {
        type: 'html-keyboard-response-timedStim',
        stimulus: function () {
            const block_type = jsPsych.timelineVariable('blockType')();
            const choiceDuration = block_type == 'dual' || block_type == 'DEMO_mixed_SRO_gambles' ?
                settings.gambles.gambles_in_dual_choice_duration :
                settings.gambles.gambles_in_single_duration()
            return `<div class="centered noRespInGambleText">` +
                `  <p>Too Slow!<br /><br />` +
                `  Please make your choice within ${Number((choiceDuration / 1000).toFixed(1))} seconds.<br /><br />` +
                `  </p>` +
                `</div>`
        },
        trial_duration: settings.gambles.noRespMsgDuration,
        response_ends_trial: false,
        data: { label: "noRespGambleMsg" },
    };

    var task_done = {
        type: 'html-keyboard-response',
        choices: [jsPsych.pluginAPI.convertKeyCharacterToKeyCode('space')],
        response_ends_trial: true,
        stimulus: function () {
            // money won:
            SRO_money_won = jsPsych.data.get().filter({ label: "SRO_task_Summary" }).select("moneyWonGold").values[0]
            SRO_money_won = SRO_money_won < 0 ? 0 : SRO_money_won
            galaxy_money_won = jsPsych.data.get().filter({ label: "resolve_gambles" }).select("moneyWonLottery").values[0]
            total_money_won = SRO_money_won + galaxy_money_won
            let htmlstr = '<div class="blockStart"><p>' +
                '  You\'re done.<br /><br />' +
                `  You earned a total of $${total_money_won.toFixed(2)} dollars.<br /><br />` +
                '  Press the spacebar to continue to the next game.' +
                '</p></div>';
            return htmlstr
        },
        on_finish: function (data) {
            // som e quick data QA:
            let SRO_sequences_completed_proportion = jsPsych.data.get().filter({ label: "task_SRO", sequenceCompleted: 1 }).count() / jsPsych.data.get().filter({ label: "task_SRO" }).count()
            let SRO_sequences_completed_inNoValuePlanet_proportion = jsPsych.data.get().filter({ label: "task_SRO", stimType: 'planet_yellow', sequenceCompleted: 1 }).count() / jsPsych.data.get().filter({ label: "task_SRO", stimType: 'planet_yellow' }).count()
            let Galaxy_choice_proportion = jsPsych.data.get().filter({ label: "gambles", isChoiceTrial: true, isChoiceMade: true }).count() / jsPsych.data.get().filter({ label: "gambles", isChoiceTrial: true }).count()

            // send the data to the database
            var dataToUpload = {
                'maintask_summary.bonus.SRO_money_won': SRO_money_won,
                'maintask_summary.bonus.galaxy_money_won': galaxy_money_won,
                'maintask_summary.bonus.total_money_won': total_money_won,
                'maintask_summary.quick_data_QA.SRO_sequences_completed_proportion': SRO_sequences_completed_proportion,
                'maintask_summary.quick_data_QA.SRO_sequences_completed_inNoValuePlanet_proportion': SRO_sequences_completed_inNoValuePlanet_proportion,
                'maintask_summary.quick_data_QA.Galaxy_choice_proportion': Galaxy_choice_proportion,
                'maintask_summary.time_elapsed': data.time_elapsed,
                'maintask_summary.end_time': new Date(),
                'screenStatusTracking': screenStatusTracking,
                'windowFocusTracking': windowFocusTracking,
                'tabSwitchingTracking': tabSwitchingTracking,
            };
            var noSuccessObj = { in: 'task_done' };

            // save to a seperate quick summary in the DB:
            dataToUpload.subjectID = subjectID;
            dataToUpload.subNum = subNum;
        },
        data: { label: "task_done", taskname: "DTH" },
    };

    // --------------------------------------------------------
    // Conditionals:
    // --------------------------------------------------------
    var if_newBlock = {
        timeline: [blockTypeMessage],
        conditional_function: function () {
            var last_SRO_trial_data = jsPsych.data.get().filter([{ label: "task_SRO" }, { label: "gambles" }]).last(1).values()[0]
            var curr_blockNum = jsPsych.timelineVariable('blockNum')()
            if (!last_SRO_trial_data || (!!last_SRO_trial_data && last_SRO_trial_data.blockNum != curr_blockNum)) {
                return true
            } else {
                return false
            }
        }
    };

    var if_dual_block = {
        timeline: [present_gambles, task_SRO, choose_gamble],
        conditional_function: function () {
            return jsPsych.timelineVariable("blockType")() == 'dual'
        }
    };

    var if_SRO_only_block = {
        timeline: [task_SRO],
        conditional_function: function () {
            return jsPsych.timelineVariable("blockType")() == 'SRO_only'
        }
    };

    var if_gamble_only_block = {
        timeline: [present_and_choose_gamble],
        conditional_function: function () {
            return jsPsych.timelineVariable("blockType")() == 'gambles_only'
        }
    };

    // check if there was no response a the gambles trial
    if_noRespGamble = {
        timeline: [noRespGambleMsg],
        conditional_function: function (data) {
            let prev_data = jsPsych.data.get().last(1).values()[0];
            return prev_data.blockType != 'SRO_only' && !prev_data.choice_key
        }
    };

    var if_endBlock = {
        timeline: [block_SRO_summary, if_SRO_manipulation, if_independentConsumptionTest],
        conditional_function: function () {
            // return true // *** for debugging
            var wasFinalBlock = jsPsych.timelineVariable('blockNum')() == settings.general.n_total_blocks(group);
            var dual_block_ended = jsPsych.timelineVariable('trialNum')() == settings.SRO_task.n_SRO_trials_per_block_in_dual() &&
                jsPsych.timelineVariable('blockType')() == 'dual';
            var SRO_only_block_ended = jsPsych.timelineVariable('trialNum')() == settings.SRO_task.n_SRO_trials_per_block_in_SRO_only() &&
                jsPsych.timelineVariable('blockType')() == 'SRO_only';
            if (!wasFinalBlock && (dual_block_ended || SRO_only_block_ended)) {
                return true
            } else return false
        }
    };

    var if_endTask = {
        timeline: [endOfTask_SRO_summary, gamble_lottery],
        conditional_function: function () {
            var wasFinalBlock = jsPsych.timelineVariable('blockNum')() == settings.general.n_total_blocks(group);
            var dual_block_ended = jsPsych.timelineVariable('trialNum')() == settings.SRO_task.n_SRO_trials_per_block_in_dual() &&
                jsPsych.timelineVariable('blockType')() == 'dual';
            var SRO_only_block_ended = jsPsych.timelineVariable('trialNum')() == settings.SRO_task.n_SRO_trials_per_block_in_SRO_only() &&
                jsPsych.timelineVariable('blockType')() == 'SRO_only';
            if (wasFinalBlock && (dual_block_ended || SRO_only_block_ended)) {
                return true
            } else return false
        }
    };

    var if_taskCompleted = {
        timeline: [task_done, cursor_on],
        conditional_function: function () {
            return (jsPsych.timelineVariable('timeLineVar_ind')() == taskTimeline_var[taskTimeline_var.length - 1].timeLineVar_ind)
            // return (jsPsych.data.get().filter({ label: "task_SRO" }).count() >= 3) // *** for debugging
        }
    };

    // ---------------------------------------------------------------------------------------
    // assemble the TASK TIME LINE (pre trial):
    // ---------------------------------------------------------------------------------------
    var task_trialProcedure = {
        timeline: [cursor_off, if_newBlock, fixation, if_dual_block, if_SRO_only_block, if_gamble_only_block, if_noRespGamble, if_endBlock, if_endTask, if_taskCompleted, saveTrialData],
        timeline_variables: taskTimeline_var,
    };

    return task_trialProcedure;
}