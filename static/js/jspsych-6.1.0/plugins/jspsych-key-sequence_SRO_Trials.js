/**
 * jspsych-html-keyboard-response
 * Adapted form Josh de Leeuw and from https://github.com/ilcb-crex/Online_experiments_jsPsych key-sequecne plugin
 *
 * plugin for displaying a stimulus and getting a multiple keyboard responses (to implement sequecne pressing)
 *
 **/


jsPsych.plugins["key-sequence_SRO_Trials"] = (function () {

    var plugin = {};

    plugin.info = {
        name: 'key-sequence_SRO_Trials',
        description: '',
        parameters: {
            stimulus: {
                type: jsPsych.plugins.parameterType.HTML_STRING,
                pretty_name: 'Stimulus',
                default: undefined,
                description: 'The HTML string to be displayed'
            },
            outcomes_count: {
                type: jsPsych.plugins.parameterType.OBJECT,
                pretty_name: 'Outcomes count',
                default: {},
                description: 'The number of times each outcome was presented'
            },
            stimType: {
                type: jsPsych.plugins.parameterType.STRING,
                pretty_name: 'Stimulus type (planet color)',
                default: undefined,
                description: 'The type of stimulus (e.g. "red", "blue")'
            },
            seq_keys: {
                type: jsPsych.plugins.parameterType.KEYCODE,
                pretty_name: 'Key sequence',
                default: undefined,
                description: 'The correct sequence the subject need to press to gain a reward.'
            },
            action_cost: {
                type: jsPsych.plugins.parameterType.INT,
                pretty_name: 'Array of action cost',
                default: undefined,
                description: 'The cost of each action in an array'
            },
            prompt: {
                type: jsPsych.plugins.parameterType.STRING,
                pretty_name: 'Prompt',
                default: null,
                description: 'Any content here will be displayed below the stimulus.'
            },
            rewardType: {
                type: jsPsych.plugins.parameterType.STRING,
                pretty_name: 'Reward type',
                default: undefined,
                description: 'The type of reward (e.g. "red", "blue")'
            },
            rewardProb: {
                type: jsPsych.plugins.parameterType.FLOAT,
                pretty_name: 'Key sequence',
                default: undefined,
                description: 'probability of winning a reward on this trial.'
            },
            isHiddenOutcome: {
                type: jsPsych.plugins.parameterType.BOOL,
                pretty_name: 'is the outcome hidden?',
                default: false,
                description: 'is the outcome hidden?'
            },
            minOutcomePresentatinoTime: {
                type: jsPsych.plugins.parameterType.INT,
                pretty_name: 'Minimum outcome presennation time',
                default: null,
                description: 'Minimum time the outcome is presented.'
            },
            stimulus_duration: {
                type: jsPsych.plugins.parameterType.INT,
                pretty_name: 'Stimulus duration',
                default: null,
                description: 'How long to hide the stimulus.'
            },
            trial_duration: {
                type: jsPsych.plugins.parameterType.INT,
                pretty_name: 'Trial duration',
                default: null,
                description: 'How long to show trial before it ends.'
            },
            timeFromEndToStopBeingReactive: {
                type: jsPsych.plugins.parameterType.INT,
                pretty_name: 'Time from end to stop being reactive (actions stop being considered)',
                default: 0,
                description: 'Time from end to stop being reactive (actions stop being considered)'
            },
            response_ends_trial: {
                type: jsPsych.plugins.parameterType.BOOL,
                pretty_name: 'Response ends trial',
                default: false,
                description: 'If true, trial will end when subject makes a response.'
            },
        }
    }

    plugin.trial = function (display_element, trial) {

        // display stimulus:
        // ---------------------------------------------
        var new_html = '<div id="jspsych-key-sequence-stimulus">' + trial.stimulus + '</div>';
        // add prompt
        if (trial.prompt !== null) {
            new_html += trial.prompt;
        }
        // draw
        display_element.innerHTML = new_html;

        // initialize trial variables:
        // ---------------------------------------------
        var startTime = performance.now();
        var sequenceCompleted = 0;
        var correctKeyPresses = 0;
        var cost_counter = 0;
        var removeRelevantTimeouts = [];
        var keyPressInfo = [];
        var canEndTrial = true;
        var outcome_presentation_time;
        var isWin;

        // Define trial functions:
        // ---------------------------------------------
        // add keyup event listener to window
        var keyupListener = function (e) {
            const keyCharArray = keyPressInfo.map(x => x.key_char)
            if (!!keyCharArray.length) {
                const relevantKeyIndex = keyCharArray.lastIndexOf(e.key.toLowerCase()) // check if the key was already pressed
                // if the key was not pressed yet add it to the keyPressInfo array
                if (relevantKeyIndex === -1) {
                    keyPressInfo.push({
                        key: e.keyCode,
                        key_char: e.key.toLowerCase(),
                        key_time: NaN,
                        key_press_duration: 'button pressed before trial started',
                        release_time: performance.now()
                    })
                    // pass             
                } else {
                    keyPressInfo[relevantKeyIndex].key_press_duration = performance.now() - keyPressInfo[relevantKeyIndex].time_in_experiment
                }
            }
        }

        // function to end trial when it is time
        var end_trial = function () {

            // kill any remaining setTimeout handlers and event listeners
            jsPsych.pluginAPI.clearAllTimeouts();
            removeRelevantTimeouts.forEach(clearTimeout);
            window.removeEventListener('keyup', keyupListener);

            // kill keyboard listeners
            jsPsych.pluginAPI.cancelKeyboardResponse(keyboardListener);


            // gather the data to store for the trial
            var trial_data = {
                "blockNum": jsPsych.timelineVariable('blockNum')(),
                "trialNum": jsPsych.timelineVariable('trialNum')(),
                "blockType": jsPsych.timelineVariable('blockType')(),

                "stimType": trial.stimType,
                "key_seq": trial.seq_keys,
                "rewardType": trial.rewardType,
                "isHiddenOutcome": trial.isHiddenOutcome,
                "sequenceCompleted": sequenceCompleted,
                "isWin": isWin,
                "total_cost": cost_counter,
                "outcomes_count": JSON.parse(JSON.stringify(trial.outcomes_count)),

                "key_press_info": keyPressInfo,
                "startTime": startTime,
                "duration": performance.now() - startTime,

                "keyPressSummary": keyPressInfo.map(function (x) { return { key_pressed: x.key_char, key_rt: x.rt } }),
            };

            // clear the display
            display_element.innerHTML = '';

            // move on to the next trial
            jsPsych.finishTrial(trial_data);

        };

        // function to handle responses by the subject		
        var after_response = function (info) {
            // record time variables
            var time_in_experiment = performance.now();
            var local_time = new Date();
            var abs_time = Date.now();

            // activate keyup listener (if it is the first press)
            if (!keyPressInfo.length) { window.addEventListener('keyup', keyupListener) };

            // get key character and check response
            var responseChar = String.fromCharCode(info.key).toLowerCase();
            var isCorrect = trial.seq_keys[correctKeyPresses] == responseChar;

            if (!trial.trial_duration || info.rt <= (trial.trial_duration - trial.timeFromEndToStopBeingReactive)) {
                // handle action (cost and animation) if sequence is not completed yet
                // --------------------------------------------------------------------
                if (trial.seq_keys.includes(responseChar) &&
                    correctKeyPresses != trial.seq_keys.length) {
                    // track cost:
                    // ---------------------------------------------
                    cost_counter = cost_counter - trial.action_cost;

                    // present action cost for a short time
                    // ---------------------------------------------
                    document.getElementById('cost_indicator_1_').style.animationDuration = String(settings.SRO_task.costAnimDuration / 1000) + 's' // **
                    var cost_indicator_id = dom_helper.duplicate('cost_indicator_1_');
                    dom_helper.show(cost_indicator_id);
                    // handle outcome status:
                    trial.outcomes_count.gold = trial.outcomes_count.gold - trial.action_cost
                    document.getElementById('gold_reward_sum').innerText = trial.outcomes_count.gold
                    //dom_helper.add_css_class('gold_reward_sum', 'numberChange')

                    // indicate action in tool_bar and in use (on the cover)
                    // ------------------------------------------------
                    // check if the action is included in the toolbar
                    if (Object.keys(settings.SRO_task.key_tool_cover_mapping).includes(responseChar)) {
                        // indicate action in tool_bar
                        dom_helper.rerun_animation('tool_bar_' + settings.SRO_task.key_tool_cover_mapping[responseChar].tool, 'tool_in_bar_indication')
                        // indicate tool in use (on the cover)
                        var action_indicator_id = dom_helper.duplicate(settings.SRO_task.key_tool_cover_mapping[responseChar].tool);
                        dom_helper.show(action_indicator_id);
                    }
                }

                // handle correct and incorrect responses:
                if (isCorrect) {
                    // // add html element to dsiplay_element with vanilla js:
                    // const action_elem = document.createElement("p");
                    // //newDiv.setAttribute("id", "jspsych-key-sequence-stimulus");
                    // action_elem.innerHTML = trial["action" + (correctKeyPresses + 1)];
                    // display_element.appendChild(action_elem);

                    correctKeyPresses++;
                    // remove relevant cover from tool_bar
                    dom_helper.add_css_class('cover' + correctKeyPresses, 'cover_disappear')

                    // check if sequence is complete
                    // ---------------------------------------------
                    if (correctKeyPresses == trial.seq_keys.length) {
                        sequenceCompleted = 1;
                        // check if reward is given
                        // ---------------------------------------------
                        isWin = Math.random() < trial.rewardProb
                        if (trial.isHiddenOutcome) {
                            document.getElementById('SRO_outcome').src = outcome_ice
                            dom_helper.add_css_class('SRO_outcome', 'goUpOutcome')
                            dom_helper.show('SRO_outcome')
                            // handle outcome status:
                            trial.outcomes_count.ice++
                            if (isWin) {
                                trial.outcomes_count['under_ice'].push(trial.rewardType)
                            } else {
                                trial.outcomes_count['under_ice'].push('no_win')
                            }
                            document.getElementById('ice_reward_sum').innerText = trial.outcomes_count.ice
                            dom_helper.add_css_class('ice_reward_sum', 'numberChange')
                        } else {
                            if (isWin) {
                                document.getElementById('SRO_outcome').src = eval('outcome_' + trial.rewardType)
                                dom_helper.add_css_class('SRO_outcome', 'goUpAndGlowOutcome')
                                dom_helper.show('SRO_outcome')
                                // handle outcome status:
                                trial.outcomes_count[trial.rewardType]++
                                document.getElementById(trial.rewardType + '_reward_sum').innerText = trial.outcomes_count[trial.rewardType]
                                dom_helper.add_css_class(trial.rewardType + '_reward_sum', 'numberChange')
                            } else {
                                document.getElementById('SRO_outcome').src = outcome_no_win
                                dom_helper.add_css_class('SRO_outcome', 'goUpOutcome')
                                dom_helper.show('SRO_outcome')
                            }
                        }

                        // do not allow to end the trial before X ms have passed
                        canEndTrial = false;
                        setTimeout(() => { canEndTrial = true }, trial.minOutcomePresentatinoTime);
                        // get current global time to measure time form without using performance.now:
                        outcome_presentation_time = Date.now();

                        // end trial if response_ends_trial is set to true:
                        if (trial.response_ends_trial) {
                            setTimeout(() => end_trial(), trial.minOutcomePresentatinoTime);
                        };

                        display_element.querySelector('#jspsych-key-sequence-stimulus').className += ' correct';
                    }
                }
            }

            // Store responses keys and RTs until confirm key is not pressed  
            keyPressInfo.push({
                key: info.key,
                key_char: responseChar,
                rt: info.rt,
                time_in_experiment: time_in_experiment,
                local_time: local_time,
                abs_time: abs_time,
                correct_key: isCorrect,
                key_press_duration: null,
            });
        };

        // Define trial eventlistener and timeouts (that starts from the beginning of the trial):
        // --------------------------------------------------------------------------------------
        // start the response listener
        var keyboardListener = jsPsych.pluginAPI.getKeyboardResponse({
            callback_function: after_response,
            valid_responses: jsPsych.ALL_KEYS,
            rt_method: 'performance',
            persist: true,
            allow_held_key: false
        });

        // hide stimulus if stimulus_duration is set
        if (trial.stimulus_duration !== null) {
            jsPsych.pluginAPI.setTimeout(function () {
                display_element.querySelector('#jspsych-key-sequence-stimulus').style.visibility = 'hidden';
            }, trial.stimulus_duration);
        }

        // end trial if trial_duration is set
        if (trial.trial_duration !== null) {
            jsPsych.pluginAPI.setTimeout(function () {
                if (trial.response_ends_trial && !!sequenceCompleted) {
                    return;
                }
                if (canEndTrial) {
                    end_trial();
                } else {
                    console.log('cannot end trial yet')
                    console.log(trial.minOutcomePresentatinoTime)
                    console.log((Date.now() - outcome_presentation_time))
                    console.log(trial.minOutcomePresentatinoTime - (Date.now() - outcome_presentation_time))
                    // time passed in ms since 
                    setTimeout(() => { end_trial() }, trial.minOutcomePresentatinoTime - (Date.now() - outcome_presentation_time));
                }
            }, trial.trial_duration);
        }

    };
    return plugin;
})();
