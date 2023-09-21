/**
 * Josh de Leeuw
 *
 * plugin for displaying a stimulus and getting a keyboard response
 *
 * documentation: docs.jspsych.org
 *
 * * Adapted by Rani in November 2022
 **/


jsPsych.plugins["html-keyboard-response-Gambles"] = (function () {

  var plugin = {};

  plugin.info = {
    name: 'html-keyboard-response-Gambles',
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
        default: [],
        description: 'The keys the subject is allowed to press to respond to the stimulus.'
      },
      curr_trial_gambles: {
        type: jsPsych.plugins.parameterType.OBJECT,
        pretty_name: 'Current trial gambles (already shuffled)',
        default: {},
        description: 'The gambles that will be presented in the current trial.'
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
      present_arrows: {
        type: jsPsych.plugins.parameterType.BOOL,
        pretty_name: 'Present arrows?',
        default: false,
        description: 'If true, arrows will be presented.'
      },
      arrows_latency: {
        type: jsPsych.plugins.parameterType.INT,
        pretty_name: 'Arrows latency (in ms)',
        default: 0,
        description: 'How long after the stimulus is presented the arrows will be presented.'
      },
      time_from_choice_to_finish: {
        type: jsPsych.plugins.parameterType.INT,
        pretty_name: 'Time from choice to finish (in ms)',
        default: 0,
        description: 'How long after the subject makes a choice the trial will end (will make the trial extend beyond trial_duration if needed).'
      },

    }
  }

  plugin.trial = function (display_element, trial) {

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
    var removeRelevantTimeouts = [];
    var keyPressInfo = [];
    var arrowsPresented = false;
    var arrowsPresentedTime = null;
    var isValidResponse = false;
    var key_loc_gamble_mapping = {};
    var choice_key;
    var choice_rt;
    var chosen_gamble;
    var chosen_location;
    var chosen_direction;
    var firstValidResponse = true;
    var isChoiceMade = false;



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
            key_press_duration: 'button pressed before trail started',
            release_time: performance.now()
          })
          // pass             
        } else {
          keyPressInfo[relevantKeyIndex].key_press_duration = performance.now() - keyPressInfo[relevantKeyIndex].time_in_experiment
        }
      }
    }

    // Handle arrows presentation, tracking, and mapping trial functions:
    // -------------------------------------------------------------------
    // randomize arrow location:
    if (!!trial.choices.length) {
      var arrow_loc_options = ['arrow_top', 'arrow_bottom']
      var [arrow_left_loc, arrow_right_loc] = jsPsych.randomization.sampleWithoutReplacement(arrow_loc_options, 2)

      if (trial.present_arrows) {
        removeRelevantTimeouts.push(setTimeout(function () {
          document.getElementById('left_arrow').classList.add(`${arrow_left_loc}`)
          document.getElementById('right_arrow').classList.add(`${arrow_right_loc}`)
          document.getElementById('left_arrow').classList.remove("hidden")
          document.getElementById('right_arrow').classList.remove("hidden")
          arrowsPresented = true;
          arrowsPresentedTime = performance.now();
        }, trial.arrows_latency));
      }
      key_loc_gamble_mapping = {
        'arrowLeft': {
          'key': trial.choices[0],
          'loc': arrow_left_loc,
          'gamble': arrow_left_loc == 'arrow_top' ? trial.curr_trial_gambles.top : trial.curr_trial_gambles.bottom
        },
        'arrowRight': {
          'key': trial.choices[1],
          'loc': arrow_right_loc,
          'gamble': arrow_right_loc == 'arrow_top' ? trial.curr_trial_gambles.top : trial.curr_trial_gambles.bottom
        }
      }
    }

    //////

    // END_TRIAL - function to END trial when it is time
    // ----------------------------------------------------------------
    var end_trial = function () {

      // kill any remaining setTimeout handlers and event listeners
      jsPsych.pluginAPI.clearAllTimeouts();
      removeRelevantTimeouts.forEach(clearTimeout);
      window.removeEventListener('keyup', keyupListener);

      // kill keyboard listeners
      jsPsych.pluginAPI.cancelKeyboardResponse(keyboardListener);

      // gather the data to store for the trial
      var trial_data = {
        // general:
        "blockNum": jsPsych.timelineVariable('blockNum')(),
        "blockType": jsPsych.timelineVariable('blockType')(),
        "trialNum": jsPsych.timelineVariable('trialNum')(),
        // gambles (pre-set):
        "gamble_type": jsPsych.timelineVariable("gambleType")(),
        "gambles": trial.curr_trial_gambles,
        "isChoiceTrial": !!trial.choices.length,
        "key_loc_gamble_mapping": key_loc_gamble_mapping,
        // gambles (user data):
        "isChoiceMade": isChoiceMade,
        "choice_key": choice_key,
        "chosen_gamble": chosen_gamble,
        "chosen_location": chosen_location,
        "chosen_direction": chosen_direction,
        "choice_rt": choice_rt,
        // general again:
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
      isValidResponse = trial.choices.includes(responseChar);

      if (isValidResponse) {
        if (firstValidResponse) {
          // record choice variables
          choice_rt = info.rt;
          isChoiceMade = true;
          chosen_gamble = key_loc_gamble_mapping.arrowLeft.key == responseChar ? key_loc_gamble_mapping.arrowLeft.gamble : key_loc_gamble_mapping.arrowRight.gamble;
          chosen_direction = key_loc_gamble_mapping.arrowLeft.key == responseChar ? 'left' : 'right';
          choice_key = responseChar;
          chosen_location = key_loc_gamble_mapping.arrowLeft.key == responseChar ? key_loc_gamble_mapping.arrowLeft.loc : key_loc_gamble_mapping.arrowRight.loc;
          // operate animation
          chosen_location == 'arrow_bottom' ? document.getElementById('flying_spaceship').classList.add("fly_to_southern_galaxy") : document.getElementById('flying_spaceship').classList.add("fly_to_northern_galaxy")
          document.getElementById('flying_spaceship').classList.remove("hidden")
          document.getElementById('gambleFrames').classList.add("gamble_frame_disappear")
          document.getElementById('gambles_text').classList.add("gamble_elements_disappear")
          document.getElementById('arrows').classList.add("gamble_elements_disappear")
          // prevent from happening again on thiis trial
          firstValidResponse = false
        }
      }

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

      if (trial.response_ends_trial && isValidResponse) {
        jsPsych.pluginAPI.setTimeout(end_trial, trial.time_from_choice_to_finish);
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
        if (!isValidResponse) { end_trial() };
      }, trial.trial_duration);
    }

  };

  return plugin;
})();
