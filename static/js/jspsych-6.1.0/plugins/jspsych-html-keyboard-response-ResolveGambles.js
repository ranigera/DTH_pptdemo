/**
 * Josh de Leeuw
 *
 * plugin for displaying a stimulus and getting a keyboard response
 *
 * documentation: docs.jspsych.org
 *
 * * Adapted by Rani in November 2022
 **/

jsPsych.plugins["html-keyboard-response-ResolveGambles"] = (function () {

    var plugin = {};

    plugin.info = {
        name: 'html-keyboard-response-ResolveGambles',
        description: '',
        parameters: {
            stimulus: {
                type: jsPsych.plugins.parameterType.HTML_STRING,
                pretty_name: 'Stimulus',
                default: undefined,
                description: 'The HTML string to be displayed'
            },
            choices: {
                type: jsPsych.plugins.parameterType.KEYCODE,
                array: true,
                pretty_name: 'Choices',
                default: jsPsych.ALL_KEYS,
                description: 'The keys the subject is allowed to press to respond to the stimulus.'
            },
            gamble_choices: {
                type: jsPsych.plugins.parameterType.KEYCODE,
                array: true,
                pretty_name: 'Gamble choices',
                default: undefined,
                description: "An array containing all the choices participants made (or didn't made) between possible gambles."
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
            // -------------------------------------------------------------
            // Relevant ONLY FOR DEMO trials (when isDemo is true)
            // -------------------------------------------------------------
            isDemo: {
                type: jsPsych.plugins.parameterType.BOOL,
                pretty_name: 'Is Demo',
                default: false,
                description: 'If true, the trial will be a demo trial.'
            },
            lottery_gamble: {  // relevant ONLY FOR DEMO trials (when isDemo is true)
                type: jsPsych.plugins.parameterType.KEYCODE,
                pretty_name: 'Is Demo',
                default: null,
                description: 'If true, the trial will be a demo trial.'
            },
            lottery_win: { // relevant ONLY FOR DEMO trials (when isDemo is true)
                type: jsPsych.plugins.parameterType.BOOL,
                pretty_name: 'is this a winning lottery?',
                default: null,
                description: 'if true and demo trial the lottery will end in a win, if false and demo trial the lottery will end in a loss.'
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
        var lottery_result = null;
        var winSum = null;
        var wonLottery = null;

        // TRIAL EVENTS VARIABLES:
        var canMoveOn = false
        var first_update_time = 1000
        var galaxy_animation_time = 1000
        var extraTime = 1000 // namely the time after the other animations end
        var lottery_anim_time = 5000

        // choose a random gamble:
        if (trial.isDemo) {
            if (!trial.lottery_gamble) { trial.lottery_gamble = undefined }
            var chosenGalaxyIndex = trial.gamble_choices.findIndex((array) => JSON.stringify(array) === JSON.stringify(trial.lottery_gamble));
        } else {
            var chosenGalaxyIndex = Math.floor(Math.random() * trial.gamble_choices.length)
        }
        var chosenGamble = trial.gamble_choices[chosenGalaxyIndex];

        // TRIAL EVENTS FUNCTIONS:
        // ---------------------------------------------------------------------------------------------------
        function spreadGalaxies(first_update_time, galaxy_animation_time, extraTime) {
            return new Promise(function (resolve) {

                setTimeout(() => resolve(), first_update_time + galaxy_animation_time + extraTime);

                document.getElementById('summary_operation').innerHTML = `Galaxy lottery time!`
                dom_helper.show('summary_operation')

                setTimeout(function () {
                    // change the text:
                    document.getElementById('summary_result').style.color = 'yellow';
                    document.getElementById('summary_result').innerHTML = 'Here are your chosen galaxies.'
                    dom_helper.show('summary_result')

                    // Make the many galxies animation:
                    // ---------------------------------------------
                    var n_gambles = trial.gamble_choices.length;
                    var galaxyWidth = document.getElementById("smallGalaxy1").width
                    var windowWidth = window.innerWidth

                    var galaxyWidthPercentage = galaxyWidth / windowWidth * 100
                    var mostLeftPosition = 5 + galaxyWidthPercentage / 2
                    var mostRightPosition = 95 - galaxyWidthPercentage / 2
                    var galaxyLocations = linspace(mostLeftPosition, mostRightPosition, n_gambles)

                    var animTime = galaxy_animation_time / 1000

                    for (var i = 0; i < n_gambles; i++) {
                        // Create a keyframe rule
                        var keyframes = `@keyframes galaxySpread${i + 1} {from {left: 50%;} to {left: ${String(galaxyLocations[i]) + '%'};}}`;
                        // Append the keyframe rule to the head of the document
                        var style = document.createElement("style");
                        style.innerHTML = keyframes;
                        document.head.appendChild(style);

                        // Set the final position and apply the animation of the elements
                        document.getElementById(`smallGalaxy${i + 1}`).style.left = String(galaxyLocations[i]) + '%'
                        document.getElementById(`smallGalaxy${i + 1}`).style.animation = `galaxySpread${i + 1} ${animTime}s linear 1`;
                        if (!trial.gamble_choices[i]) {
                            document.getElementById(`noChoice${i + 1}`).style.left = String(galaxyLocations[i]) + '%'
                            document.getElementById(`noChoice${i + 1}`).style.animation = `galaxySpread${i + 1} ${animTime}s linear 1`;
                        } else {
                            document.getElementById(`sumFrameDiv${i + 1}`).style.left = String(galaxyLocations[i]) + '%'
                            document.getElementById(`probBarDiv${i + 1}`).style.left = String(galaxyLocations[i]) + '%'
                            document.getElementById(`GambleSum${i + 1}`).style.left = String(galaxyLocations[i]) + '%'
                            document.getElementById(`sumFrameDiv${i + 1}`).style.animation = `galaxySpread${i + 1} ${animTime}s linear 1`;
                            document.getElementById(`probBarDiv${i + 1}`).style.animation = `galaxySpread${i + 1} ${animTime}s linear 1`;
                            document.getElementById(`GambleSum${i + 1}`).style.animation = `galaxySpread${i + 1} ${animTime}s linear 1`;
                        }
                    }

                }, first_update_time);
            })
        };

        function chooseGalaxyRandomly(first_update_time, galaxy_animation_time, extraTime, chosenGalaxyIndex, chosenGamble) {
            return new Promise(function (resolve) {

                setTimeout(() => resolve(), first_update_time + galaxy_animation_time + extraTime);

                document.getElementById('summary_result').innerHTML = ''
                document.getElementById('summary_operation').innerHTML = `And the chosen galaxy is...`
                dom_helper.rerun_animation('summary_operation', 'text_gradual_appear')

                setTimeout(function () {
                    var animTime = galaxy_animation_time / 1000
                    // Create a keyframe rule
                    var keyframes = {
                        gal_n_frame: `@keyframes galaxyToCenter {100% {left: 50%; top: 63.9%; }}`,
                        sumFrameToC: `@keyframes sumFrameCenter {100% {left: 50%; top: 63%; height: 9vh; width: 13.4vh;}}`,
                        sumToC: `@keyframes sumToCenter {100% {left: 50%; top: 62.5%; font-size: 8.2vh; -webkit-text-stroke: 0.35vh black;}}`,
                        probBarToC: `@keyframes probBarToCenter {100% {left: 50%; top: 84%; height: 10vh; width: 70vh;}}`,
                    }
                    // Append the keyframe rule to the head of the document
                    for (var key in keyframes) {
                        var style = document.createElement("style");
                        style.innerHTML = keyframes[key];
                        document.head.appendChild(style);
                    }
                    // Apply the animation to the element
                    document.getElementById(`smallGalaxy${chosenGalaxyIndex + 1}`).style.animation = `galaxyToCenter ${animTime}s linear 1 forwards`;
                    if (!chosenGamble) {
                        document.getElementById(`noChoice${chosenGalaxyIndex + 1}`).style.animation = `galaxyToCenter ${animTime}s linear 1 forwards`;
                    } else {
                        document.getElementById(`sumFrameDiv${chosenGalaxyIndex + 1}`).style.animation = `sumFrameCenter ${animTime}s linear 1 forwards`;
                        document.getElementById(`GambleSum${chosenGalaxyIndex + 1}`).style.animation = `sumToCenter ${animTime}s linear 1 forwards`;
                        document.getElementById(`probBarDiv${chosenGalaxyIndex + 1}`).style.animation = `probBarToCenter ${animTime}s linear 1 forwards`;
                    }

                    document.getElementById('summary_result').style.color = 'yellow';
                    document.getElementById('summary_result').innerHTML = `This is the chosen galaxy.`
                    dom_helper.rerun_animation('summary_result', 'text_gradual_appear')

                }, first_update_time);

            })
        };

        function runLottery(first_update_time, galaxy_animation_time, extraTime, chosenGamble) {
            return new Promise(function (resolve) {

                if (!chosenGamble) {
                    setTimeout(() => resolve(), first_update_time + galaxy_animation_time + extraTime);
                    document.getElementById('summary_result').innerHTML = ''
                    document.getElementById('summary_operation').innerHTML = `No choice on this trial.`
                    dom_helper.rerun_animation('summary_operation', 'text_gradual_appear')
                } else {
                    setTimeout(() => resolve(), first_update_time + 3 * galaxy_animation_time + lottery_anim_time + extraTime);
                    // set size for the winning and loosing bars:
                    document.getElementById('summary_result').innerHTML = ''
                    document.getElementById('summary_operation').innerHTML = `Preparing lottery...`
                    dom_helper.rerun_animation('summary_operation', 'text_gradual_appear')
                }

                setTimeout(function () {
                    if (!chosenGamble) {
                        document.getElementById('summary_result').style.color = 'darkgray';
                        document.getElementById('summary_result').innerHTML = `There will be no lottery.`
                        dom_helper.rerun_animation('summary_result', 'text_gradual_appear')

                        dom_helper.show('lotteryBarDiv')
                        dom_helper.show('moneyBagId')
                        setTimeout(function () {
                            document.getElementById(`moneyBagId`).style.animation = `disappearGradually_animation ${galaxy_animation_time / 1000}s linear 1 forwards`;
                            document.getElementById('lotteryBarBigText').innerHTML = `NO LOTTERY`
                            dom_helper.show('lotteryBarBigText')
                        }, galaxy_animation_time);
                    } else {
                        // get winning chance of the selected galaxy:
                        var winChance = Math.round(chosenGamble[1] * 100)
                        winSum = chosenGamble[0]

                        // set size for the winning and loosing bars:
                        document.getElementById('winSide').style.width = String(winChance) + '%'
                        document.getElementById('loseSide').style.width = String(100 - winChance) + '%'

                        // set text size on the bars:
                        if (winChance == 100) {
                            document.getElementById('winTxt').style.fontSize = '3.9vh'
                            document.getElementById('loseTxt').style.fontSize = '0vh'
                            document.getElementById('winSide').style.borderRight = 'none'
                            document.getElementById('loseSide').style.borderLeft = 'none'
                        } else if (winChance > 90) {
                            document.getElementById('winTxt').style.fontSize = '3.9vh'
                            document.getElementById('loseTxt').style.fontSize = '1.3vh'
                        } else if (winChance > 85) {
                            document.getElementById('winTxt').style.fontSize = '3.9vh'
                            document.getElementById('loseTxt').style.fontSize = '2.6vh'
                        } else if (winChance < 10) {
                            document.getElementById('winTxt').style.fontSize = '1.3vh'
                            document.getElementById('loseTxt').style.fontSize = '3.9vh'
                        } else if (winChance < 15) {
                            document.getElementById('winTxt').style.fontSize = '2.6vh'
                            document.getElementById('loseTxt').style.fontSize = '3.9vh'
                        } else {
                            document.getElementById('winTxt').style.fontSize = '3.9vh'
                            document.getElementById('loseTxt').style.fontSize = '3.9vh'
                        }

                        //show lottery bar:
                        dom_helper.show('lotteryBarDiv')
                        dom_helper.show('moneyBagId')
                        dom_helper.show('winTxt')
                        dom_helper.show('loseTxt')

                        // perform the lottery:
                        // ---------------------
                        if (trial.isDemo) {
                            // set lottery pre-determined outcome for the demo trials:
                            lottery_result = trial.lottery_win ? chosenGamble[1] / 2 : chosenGamble[1] + (1 - chosenGamble[1]) / 2; // place the lottery indicator in the middle of the win/loss area in the lottery bar
                        } else {
                            // make the lottery for chosenGamble[1]:
                            lottery_result = Math.random()
                        }
                        wonLottery = lottery_result < chosenGamble[1] ? true : false
                        setTimeout(function () {

                            document.getElementById('summary_result').style.color = 'yellow';
                            document.getElementById('summary_result').innerHTML = `Running...`
                            dom_helper.rerun_animation('summary_result', 'text_gradual_appear')

                            // Create a keyframe rule
                            var keyframes = `@keyframes lotteryAnim {
                            0% {left: 50%;}
                            15% {left: 0%;}
                            30% {left: 100%;}
                            45% {left: 0%;}
                            60% {left: 100%;}
                            75% {left: 0%;}
                            90% {left: 100%;}
                            100% {left: ${lottery_result * 100}%;}}`;

                            // Append the keyframe rule to the head of the document
                            var style = document.createElement("style");
                            style.innerHTML = keyframes;
                            document.head.appendChild(style);
                            // Apply the animation to the element
                            document.getElementById(`moneyBagId`).style.animation = `lotteryAnim ${lottery_anim_time / 1000}s cubic-bezier( 0.5, 0.1, 0.1, 1 ) 1 forwards`;
                        }, galaxy_animation_time);

                        setTimeout(function () {
                            dom_helper.hide('winTxt')
                            dom_helper.hide('loseTxt')

                            if (wonLottery) {
                                document.getElementById('lotteryBarBigText').innerHTML = `YOU WON $${winSum}`

                                // Create a keyframe rule
                                var keyframes = `@keyframes moneyBagWinAnim {
                                                    0% {height: 10vh; top: 0; left: ${lottery_result * 100}%;}
                                                    100% {height: 24vh; top: -27vh; left: 50%;}}`;
                                // Append the keyframe rule to the head of the document
                                var style = document.createElement("style");
                                style.innerHTML = keyframes;
                                document.head.appendChild(style);
                                // Apply the animation to the element
                                document.getElementById(`moneyBagId`).style.animation = `moneyBagWinAnim ${galaxy_animation_time / 1000}s linear 1 forwards, glow_outcome_animation 1s linear infinite forwards`;
                            } else {
                                // Create a keyframe rule
                                var keyframes = `@keyframes monyeBagDisappear {
                                                    0% {opacity: 1; left: ${lottery_result * 100}%;}
                                                    100% {opacity: 0; left: ${lottery_result * 100}%;}`;
                                // Append the keyframe rule to the head of the document
                                var style = document.createElement("style");
                                style.innerHTML = keyframes;
                                document.head.appendChild(style);
                                // Apply the animation to the element
                                document.getElementById(`moneyBagId`).style.animation = `monyeBagDisappear ${galaxy_animation_time / 1000}s linear 1 forwards`;
                                document.getElementById('lotteryBarBigText').innerHTML = `NO WIN...`
                            }
                            dom_helper.show('lotteryBarBigText')

                        }, lottery_anim_time + galaxy_animation_time + galaxy_animation_time);
                    }

                }, first_update_time);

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

                "chosenGalaxyIndex": chosenGalaxyIndex,
                "chosenGamble": chosenGamble,
                "lottery_result": lottery_result,
                "wonLottery": wonLottery,
                "moneyWonLottery": wonLottery * winSum,

                "key_press_info": keyPressInfo,
                "startTime": startTime,
                "duration": performance.now() - startTime,
            };

            // clear the display
            display_element.innerHTML = '';

            // move on to the next trial
            jsPsych.finishTrial(trial_data);
        };

        // AFTER_RESPONSE - function to handle RESPONSES by the subject
        // ----------------------------------------------------------------
        var after_response = function (info) {
            // record time variables

            var time_in_experiment = performance.now();
            var local_time = new Date();
            var abs_time = Date.now();

            // activate keyup listener (if it is the first press)
            if (!keyPressInfo.length) { window.addEventListener('keyup', keyupListener) };

            // get key character and check response
            var responseChar = String.fromCharCode(info.key).toLowerCase();
            var isValidResponse = trial.choices.includes(info.key);
            console.log(isValidResponse)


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
                end_trial();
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
        // handling green icy objects:
        await spreadGalaxies(first_update_time, galaxy_animation_time, extraTime)
        // trying top sell gems:
        await chooseGalaxyRandomly(first_update_time, galaxy_animation_time, extraTime, chosenGalaxyIndex, chosenGamble)
        await runLottery(first_update_time, galaxy_animation_time, extraTime, chosenGamble)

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

