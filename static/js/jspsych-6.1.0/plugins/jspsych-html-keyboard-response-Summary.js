/**
 * jspsych-html-keyboard-response-Summary
 * Josh de Leeuw
 *
 * plugin for displaying a stimulus and getting a keyboard response
 *
 * documentation: docs.jspsych.org
 *
 * * Adapted by Rani in November 2022
 **/

jsPsych.plugins["html-keyboard-response-Summary"] = (function () {

    var plugin = {};

    plugin.info = {
        name: 'html-keyboard-response-Summary',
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
            rewardWorth: {
                type: jsPsych.plugins.parameterType.INT,
                pretty_name: 'Reward worth',
                default: null,
                description: 'The worth of the reward, i.e., the gems, in gold'
            },
            goldUnitWorth: {
                type: jsPsych.plugins.parameterType.INT,
                pretty_name: 'Gold unit worth',
                default: null,
                description: 'The worth of the gold unit in real dollars'
            },
            choices: {
                type: jsPsych.plugins.parameterType.KEYCODE,
                array: true,
                pretty_name: 'Choices',
                default: jsPsych.ALL_KEYS,
                description: 'The keys the subject is allowed to press to respond to the stimulus.'
            },
            prompt: {
                type: jsPsych.plugins.parameterType.STRING,
                pretty_name: 'Prompt',
                default: null,
                description: 'Any content here will be displayed below the stimulus.'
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
            response_ends_trial: {
                type: jsPsych.plugins.parameterType.BOOL,
                pretty_name: 'Response ends trial',
                default: true,
                description: 'If true, trial will end when subject makes a response.'
            },
            final_summary: {
                type: jsPsych.plugins.parameterType.BOOL,
                pretty_name: 'Final summary',
                default: false,
                description: 'If true, will add additional part for the end of the task.'
            },
            demoShowingFixedMoney: {
                type: jsPsych.plugins.parameterType.BOOL,
                pretty_name: "show a predetermined sum of money sum (made for the demo of the game's end summary)",
                default: false,
                description: 'If true, will not fixed value determined by fixedSumToShow.'
            },
            fixedMoneyToShowInDemo: {
                type: jsPsych.plugins.parameterType.INT,
                pretty_name: "the sum of money to show if demoShowingFixedMoney is true (made for the demo of the game's end summary)",
                default: 4,
                description: "the sum of money to show if demoShowingFixedMoney is true (made for the demo of the game's end summary)",
            },
            maxDollarsInSRO_task: {
                type: jsPsych.plugins.parameterType.INT,
                pretty_name: "the maximum amount of money that can be won in the SRO task",
                default: 0,
                description: "the maximum amount of money that can be won in the SRO task",
            },
        }
    }


    plugin.trial = async function (display_element, trial) {

        var new_html = '<div id="jspsych-html-keyboard-response-stimulus">' + trial.stimulus + '</div>';

        // add prompt
        if (trial.prompt !== null) {
            new_html += trial.prompt;
        }

        // draw
        display_element.innerHTML = new_html;

        // initialize trial variables:
        // ---------------------------------------------
        var startTime = performance.now();
        var keyPressInfo = [];
        // TRIAL EVENTS VARIABLES:
        var canMoveOn = false
        var first_update_time = 1000
        var total_selling_animation_time = 2000
        var total_defrosting_animation_time = 4000 // They are expected to collect much more ice, so more time should be given for defrosting
        var extraTime = 1000 // namely the time after the other animations end
        var rewardWorth = trial.rewardWorth;
        var dollarsWon = null;
        var setIntervalsObject = {};

        // this 2 are made for the final summary:
        var canMoveAfterGameSummary = false
        var endOfGameGoldSummary_is_in_action = false
        // Note: the times for the final summary are set inside the function "endOfGameGoldSummary" (see below)

        // TRIAL EVENTS FUNCTIONS:
        // ---------------------------------------------------------------------------------------------------
        // a function for "handling the ice" (and defrosting) animations and relevant variable updates: 
        function handlingIcyObjects(first_update_time, total_defrosting_animation_time, extraTime) {
            return new Promise(function (resolve) {

                if (!!trial.outcomes_count.ice) {
                    setTimeout(() => resolve(), first_update_time + total_defrosting_animation_time + extraTime);
                } else {
                    setTimeout(() => resolve(), first_update_time + extraTime);
                }

                document.getElementById('summary_operation').innerHTML = 'Checking for green ice...'
                dom_helper.show('summary_operation')

                setTimeout(function () {
                    if (!!trial.outcomes_count.ice) {

                        var animationTimeStep = total_defrosting_animation_time / trial.outcomes_count.ice

                        // change the text:
                        document.getElementById('summary_result').style.color = 'yellow';
                        document.getElementById('summary_result').innerHTML = 'Defrosting green ice.'
                        dom_helper.show('summary_result')


                        // prepare animations:
                        document.getElementById(`ice_reward_sum`).style.animationDuration = String(animationTimeStep / 1000 / 2) + 's' // **
                        document.getElementById('red_reward_sum').style.animationDuration = String(animationTimeStep / 1000 / 2) + 's' // **
                        document.getElementById('blue_reward_sum').style.animationDuration = String(animationTimeStep / 1000 / 2) + 's' // **
                        dom_helper.change_class_style('near_ice_uncovered_outcome', 'animationDuration', String(animationTimeStep / 1000) + 's') // **
                        document.getElementById('near_red_reward_change').style.animationDuration = String(animationTimeStep / 1000) + 's' // **
                        document.getElementById('near_blue_reward_change').style.animationDuration = String(animationTimeStep / 1000) + 's' // **

                        // start the animation for the defrosting:
                        var timeStamp = Date.now()
                        setIntervalsObject[`defrostingIntervalFunc_${timeStamp}`] = setInterval(function () {
                            if (document.getElementById(`ice_reward_sum`).innerHTML > 0) {
                                // get the type of reward (in the order collected) at each step:
                                var defrostedRewardType = trial.outcomes_count.under_ice.shift(); // it also updates outcomes_count

                                // reduce ice by 1 each step:
                                document.getElementById(`ice_reward_sum`).innerHTML--
                                dom_helper.rerun_animation(`ice_reward_sum`, 'numberChangeInSummary')
                                // update outcomes_count:
                                trial.outcomes_count.ice--;

                                // animation of the defrosted outcome
                                dom_helper.rerun_animation(`near_ice_${defrostedRewardType}`, 'amountChangeIndicationInSummary')

                                if (defrostedRewardType != 'no_win') {
                                    // increase the number of relevant gems by 1 each step:
                                    document.getElementById(`${defrostedRewardType}_reward_sum`).innerHTML++
                                    dom_helper.rerun_animation(`${defrostedRewardType}_reward_sum`, 'numberChangeInSummary')
                                    // indicate the number increase near the the sum:
                                    document.getElementById(`near_${defrostedRewardType}_reward_change`).innerHTML = `+1`;
                                    dom_helper.rerun_animation(`near_${defrostedRewardType}_reward_change`, 'amountChangeIndicationInSummary')
                                    // update outcomes_count
                                    trial.outcomes_count[defrostedRewardType]++;
                                }
                            }
                            // stop the setInterval when the number of gems (of the relevant type) is 0:
                            else if (document.getElementById(`ice_reward_sum`).innerHTML <= 0) {
                                clearInterval(setIntervalsObject[`defrostingIntervalFunc_${timeStamp}`])
                            }
                        }, animationTimeStep)

                    } else {
                        // change the text:
                        document.getElementById('summary_result').style.color = 'wheat';
                        document.getElementById('summary_result').innerHTML = 'No green ice.'
                        dom_helper.show('summary_result')
                    }
                }, first_update_time);
            })
        };

        // a function for "selling the gems" animations and relevant variable updates: 
        function sellingGems(rewardType, rewardWorth, first_update_time, total_selling_animation_time, extraTime) {
            return new Promise(function (resolve) {

                setTimeout(() => resolve(), first_update_time + total_selling_animation_time + extraTime);

                document.getElementById('summary_result').innerHTML = ''
                document.getElementById('summary_operation').innerHTML = `Trying to sell the ${rewardType} gems...`
                dom_helper.rerun_animation('summary_operation', 'text_gradual_appear')

                // **** add here conditional statement for devaluation:
                setTimeout(function () {

                    var trialToCheckDevaluation = jsPsych.data.get().filter({ label: 'task_SRO', stimType: `planet_${rewardType}` }).last(1).values()[0]
                    var isDevalued = typeof trialToCheckDevaluation == 'undefined' ? false : trialToCheckDevaluation.activeManip == 'devaluation';

                    if (!!trial.outcomes_count[rewardType]) {

                        var animationTimeStep = total_selling_animation_time / trial.outcomes_count[rewardType]

                        if (isDevalued) {
                            // change the text:
                            document.getElementById('summary_result').style.color = 'darkgray';
                            document.getElementById('summary_result').innerHTML = `The astronaut buying ${rewardType} gems has left, cannot sell.`
                            dom_helper.rerun_animation('summary_result', 'text_gradual_appear')
                            // prepare animation:
                            document.getElementById(`${rewardType}_reward_sum`).style.animationDuration = String(animationTimeStep / 1000 / 2) + 's' // **

                            // start the animation for the "selling":
                            var timeStamp = Date.now()
                            setIntervalsObject[`sellingIntervalFunc_${timeStamp}`] = setInterval(function () {
                                if (document.getElementById(`${rewardType}_reward_sum`).innerHTML > 0) {
                                    document.getElementById(`${rewardType}_reward_sum`).innerHTML--
                                    dom_helper.rerun_animation(`${rewardType}_reward_sum`, 'numberChangeInSummary')

                                    trial.outcomes_count[rewardType]--;
                                }
                                // stop the setInterval when the number of gems (of the relevant type) is 0:
                                else if (document.getElementById(`${rewardType}_reward_sum`).innerHTML <= 0) {
                                    clearInterval(setIntervalsObject[`sellingIntervalFunc_${timeStamp}`])
                                }
                            }, animationTimeStep)

                        } else {
                            // change the text:
                            document.getElementById('summary_result').style.color = 'yellow';
                            document.getElementById('summary_result').innerHTML = `Selling the ${rewardType} gems.`
                            dom_helper.rerun_animation('summary_result', 'text_gradual_appear')

                            // prepare animations:
                            document.getElementById(`${rewardType}_reward_sum`).style.animationDuration = String(animationTimeStep / 1000 / 2) + 's' // **
                            document.getElementById('gold_reward_sum').style.animationDuration = String(animationTimeStep / 1000 / 2) + 's' // **
                            document.getElementById('near_gold_reward_change').style.animationDuration = String(animationTimeStep / 1000) + 's' // **

                            // start the animation for the selling:
                            var timeStamp = Date.now()
                            setIntervalsObject[`sellingIntervalFunc_${timeStamp}`] = setInterval(function () {
                                if (document.getElementById(`${rewardType}_reward_sum`).innerHTML > 0) {
                                    document.getElementById(`${rewardType}_reward_sum`).innerHTML--
                                    dom_helper.rerun_animation(`${rewardType}_reward_sum`, 'numberChangeInSummary')
                                    document.getElementById('gold_reward_sum').innerHTML = Number(document.getElementById('gold_reward_sum').innerHTML) + rewardWorth
                                    dom_helper.rerun_animation('gold_reward_sum', 'numberChangeInSummary')
                                    document.getElementById('near_gold_reward_change').innerHTML = `+${rewardWorth}`;
                                    dom_helper.rerun_animation('near_gold_reward_change', 'amountChangeIndicationInSummary')

                                    trial.outcomes_count[rewardType]--;
                                    trial.outcomes_count.gold += rewardWorth;
                                }
                                // stop the setInterval when the number of gems (of the relevant type) is 0:
                                else if (document.getElementById(`${rewardType}_reward_sum`).innerHTML <= 0) {
                                    clearInterval(setIntervalsObject[`sellingIntervalFunc_${timeStamp}`])
                                }
                            }, animationTimeStep)
                        }
                    } else {
                        if (isDevalued) {
                            // change the text:
                            document.getElementById('summary_result').style.color = 'darkgray';
                            document.getElementById('summary_result').innerHTML = `The astronaut buying ${rewardType} gems has left, cannot sell.`
                            dom_helper.rerun_animation('summary_result', 'text_gradual_appear')
                        } else {
                            // change the text:
                            document.getElementById('summary_result').style.color = 'wheat';
                            document.getElementById('summary_result').innerHTML = `No ${rewardType} gems to sell.`
                            dom_helper.rerun_animation('summary_result', 'text_gradual_appear')
                        }
                    }

                    // Do for devaluation anyway:
                    if (isDevalued) {
                        // prepare animation:
                        document.getElementById(`near_${rewardType}_reward_change`).style.animationDuration = '1s'; // **
                        // show the "CANNOT SELL" text:
                        document.getElementById(`near_${rewardType}_reward_change`).style.color = 'darkgray';
                        document.getElementById(`near_${rewardType}_reward_change`).innerHTML = `CANNOT SELL`;
                        dom_helper.remove_css_class(`near_${rewardType}_reward_change`, 'amountChangeIndicationInSummary')
                        dom_helper.add_css_class(`near_${rewardType}_reward_change`, 'blinking')
                    }

                }, first_update_time);

            })
        };

        // a function for "selling the gems" animations and relevant variable updates: 
        function endOfGameGoldSummary(extraTime) {
            return new Promise(function (resolve) {

                // Define time in process variables:
                var goldAnimAfter = 1500;
                var messageAfter = goldAnimAfter + 2000; // 2000 is the time of the gold animation
                var pressToContinueAfter = goldAnimAfter + messageAfter + 1000; // 1000 is the time of the message animation

                // calculate winning amount in dollars:
                if (trial.demoShowingFixedMoney) {
                    dollarsWon = trial.fixedMoneyToShowInDemo
                } else {
                    dollarsWon = trial.outcomes_count.gold * trial.goldUnitWorth
                    // just in case, if it's over the maximum (becasue of a bug), set it to the maximum:
                    dollarsWon = dollarsWon > trial.maxDollarsInSRO_task ? trial.maxDollarsInSRO_task : dollarsWon
                }
                dollarsWon = dollarsWon.toFixed(2)
                var goldAcquired = trial.outcomes_count.gold

                setTimeout(() => resolve(), pressToContinueAfter + extraTime);

                // Show end of game message:
                document.getElementById('summary_operation').style.color = 'yellow';
                document.getElementById('summary_operation').innerHTML = `THE GAME IS OVER`
                document.getElementById('summary_operation').style.justifyContent = 'center'
                dom_helper.rerun_animation('summary_operation', 'text_gradual_appear')
                // Make the message blink:
                dom_helper.add_css_class('summary_operation', 'endOfGameMsgBlinking')
                dom_helper.add_css_class('reward_summary_wrapper', 'expandLeftAndRight')

                dom_helper.add_css_class('reward_summary_line_ice', 'SRO_summary_lines_disappear')
                dom_helper.add_css_class('reward_summary_line_red', 'SRO_summary_lines_disappear')
                dom_helper.add_css_class('reward_summary_line_blue', 'SRO_summary_lines_disappear')

                setTimeout(function () {
                    dom_helper.add_css_class('ice_reward', 'moveRightUpAndGrow')
                    dom_helper.add_css_class('red_reward', 'moveRightUpAndGrow')
                    dom_helper.add_css_class('blue_reward', 'moveRightUpAndGrow')
                    dom_helper.add_css_class('gold_reward', 'moveRightUpAndGrow_and_Glow')

                    dom_helper.add_css_class('ice_reward_sum', 'moveLeftUpAndGrow')
                    dom_helper.add_css_class('red_reward_sum', 'moveLeftUpAndGrow')
                    dom_helper.add_css_class('blue_reward_sum', 'moveLeftUpAndGrow')
                    document.getElementById('gold_reward_sum').style.animationDuration = ''
                    dom_helper.add_css_class('gold_reward_sum', 'moveLeftUpAndGrow')
                }, goldAnimAfter)

                setTimeout(function () {
                    var congratsMsg = dollarsWon > 0 ? 'Congratulations!' : '';
                    document.getElementById('SRO_summary_box').innerHTML = `<p>You have ACQUIRED <strong>${goldAcquired}</strong> gold units<br>which entitiles you to:<br><span class="sumWonBlinking_and_Glow"><strong>$${dollarsWon}</strong></span><br>${congratsMsg}</p>`
                    dom_helper.show('SRO_summary_box')
                }, messageAfter)

                setTimeout(function () {
                    if (trial.demoShowingFixedMoney) {
                        document.getElementById('SRO_summary_continue_box').innerHTML = `<p>Press space to continue...</p>`
                    } else {
                        document.getElementById('SRO_summary_continue_box').innerHTML = `<p>Press space to begin the galaxy lottery.</p>`
                    }
                    dom_helper.show('SRO_summary_continue_box')
                }, pressToContinueAfter)

            })
        };

        // a function just for waiting: 
        function timeout(ms) {
            return new Promise(resolve => setTimeout(resolve, ms));
        }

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
                        key_press_duration: 'button pressed before trail started',
                        release_time: performance.now()
                    })
                    // pass             
                } else {
                    keyPressInfo[relevantKeyIndex].key_press_duration = performance.now() - keyPressInfo[relevantKeyIndex].time_in_experiment
                }
            }
        }

        // END_TRIAL - function to END trial when it is time
        // ---------------------------------------------------------------------------------------------------
        var end_trial = function () {

            // kill any remaining setTimeout handlers and event listeners
            jsPsych.pluginAPI.clearAllTimeouts();
            window.removeEventListener('keyup', keyupListener);

            // kill keyboard listeners
            if (typeof keyboardListener !== 'undefined') {
                jsPsych.pluginAPI.cancelKeyboardResponse(keyboardListener);
            }

            // gather the data to store for the trial
            var trial_data = {
                "blockNum": jsPsych.timelineVariable('blockNum')(),
                "blockType": jsPsych.timelineVariable('blockType')(),
                "trialNum": jsPsych.timelineVariable('trialNum')(),

                "outcomes_count": JSON.parse(JSON.stringify(trial.outcomes_count)),

                "key_press_info": keyPressInfo,
                "startTime": startTime,
                "duration": performance.now() - startTime,
            };
            // add info if this is the SRO task summary 
            if (trial.final_summary) {
                trial_data.goldUnitWorth = trial.goldUnitWorth;
                trial_data.moneyWonGold = Number(dollarsWon);
            }

            // clear the display
            display_element.innerHTML = '';

            // move on to the next trial
            jsPsych.finishTrial(trial_data);
        };

        // AFTER_RESPONSE - function to handle RESPONSES by the subject
        // ----------------------------------------------------------------
        var after_response = async function (info) {
            // record time variables

            var time_in_experiment = performance.now();
            var local_time = new Date();
            var abs_time = Date.now();

            // activate keyup listener (if it is the first press)
            if (!keyPressInfo.length) { window.addEventListener('keyup', keyupListener) };

            // get key character and check response
            var responseChar = String.fromCharCode(info.key).toLowerCase();
            var isValidResponse = trial.choices.includes(info.key);

            // after a valid response, the stimulus will have the CSS class 'responded'
            // which can be used to provide visual feedback that a response was recorded
            display_element.querySelector('#jspsych-html-keyboard-response-stimulus').className += ' responded';

            // Store responses keys and RTs until confirm key is not pressed  
            keyPressInfo.push({
                key: info.key,
                key_char: responseChar,
                rt: info.rt,
                time_in_experiment: time_in_experiment,
                local_time: local_time,
                abs_time: abs_time,
                correct_key: isValidResponse,
                key_press_duration: null,
            });

            if (trial.response_ends_trial && isValidResponse && canMoveOn) {
                if (!trial.final_summary) {
                    end_trial();
                } else {
                    if (canMoveAfterGameSummary) {
                        end_trial();
                    } else if (!endOfGameGoldSummary_is_in_action) {
                        endOfGameGoldSummary_is_in_action = true;
                        await endOfGameGoldSummary(extraTime)
                        canMoveAfterGameSummary = true;
                    }
                }
            }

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
                display_element.querySelector('#jspsych-html-keyboard-response-stimulus').style.visibility = 'hidden';
            }, trial.stimulus_duration);
        }

        // end trial if trial_duration is set
        if (trial.trial_duration !== null) {
            jsPsych.pluginAPI.setTimeout(function () {
                end_trial();
            }, trial.trial_duration);
        }

        // Run the sequence of summary, including the animations:
        // ---------------------------------------------------------
        // handling icy objects:
        await handlingIcyObjects(first_update_time, total_defrosting_animation_time, extraTime)
        // trying top sell gems:
        await sellingGems('red', rewardWorth, first_update_time, total_selling_animation_time, extraTime)
        await sellingGems('blue', rewardWorth, first_update_time, total_selling_animation_time, extraTime)

        // prompt to continue:
        dom_helper.removeElement('summary_result')
        document.getElementById('summary_operation').innerHTML = `Press space to continue...`
        document.getElementById('summary_operation').style.justifyContent = 'center'
        dom_helper.rerun_animation('summary_operation', 'text_gradual_appear')
        await timeout(1000)
        canMoveOn = true
    };

    return plugin;
})();

