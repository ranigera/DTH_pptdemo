/**
 * Josh de Leeuw
 *
 * plugin for displaying a stimulus and getting a keyboard response
 *
 * documentation: docs.jspsych.org
 *
 * * Adapted by Rani in November 2022
 **/


jsPsych.plugins["html-keyboard-response-timedStim"] = (function () {

  var plugin = {};

  plugin.info = {
    name: 'html-keyboard-response-timedStim',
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
      trial_duration: {
        type: jsPsych.plugins.parameterType.INT,
        pretty_name: 'Trial duration',
        default: null,
        description: 'How long to show trial before it ends.'
      },
      response_ends_trial: {
        type: jsPsych.plugins.parameterType.BOOL,
        pretty_name: 'Response ends trial',
        default: false,
        description: 'If true, trial will end when subject makes a response.'
      },
      demandSpecialConfirmation: {
        type: jsPsych.plugins.parameterType.BOOL,
        pretty_name: 'Demand special confirmation',
        default: false,
        description: 'If true, subject will have to press the space bar to confirm the response.'
      },
      confirmationCharacterIfRequired: {
        type: jsPsych.plugins.parameterType.KEYCODE,
        pretty_name: 'Confirmation character if required',
        default: '',
        description: 'The key the subject is required to press to confirm the response.'
      },
    }
  }

  plugin.trial = function (display_element, trial) {

    var new_html = '<div id="jspsych-html-keyboard-response-stimulus">' + trial.stimulus + '</div>';

    // draw
    display_element.innerHTML = new_html;

    // initialize trial variables:
    // ---------------------------------------------
    var startTime = performance.now();
    var removeRelevantTimeouts = [];
    var keyPressInfo = [];
    var prevResponseChar = null;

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
        "blockNum": jsPsych.timelineVariable('blockNum')(),
        "trialNum": jsPsych.timelineVariable('trialNum')(),
        "blockType": jsPsych.timelineVariable('blockType')(),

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
      if (trial.demandSpecialConfirmation) {
        isValidResponse = isValidResponse && prevResponseChar === trial.confirmationCharacterIfRequired;
        prevResponseChar = responseChar;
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

    // end trial if trial_duration is set
    if (trial.trial_duration !== null) {
      jsPsych.pluginAPI.setTimeout(function () {
        end_trial();
      }, trial.trial_duration);
    }

  };

  return plugin;
})();
