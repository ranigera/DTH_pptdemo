/**
 * jspsych-call-function
 * plugin for calling an arbitrary function during a jspsych experiment
 * Josh de Leeuw
 *
 * documentation: docs.jspsych.org
 *
 * * Adapted by Rani in January 2023
 **/

jsPsych.plugins['call-function-ConsumptionTest'] = (function () {

  var plugin = {};

  plugin.info = {
    name: 'call-function-ConsumptionTest',
    description: '',
    parameters: {
      func: {
        type: jsPsych.plugins.parameterType.FUNCTION,
        pretty_name: 'Function',
        default: undefined,
        description: 'Function to call'
      },
      async: {
        type: jsPsych.plugins.parameterType.BOOL,
        pretty_name: 'Asynchronous',
        default: false,
        description: 'Is the function call asynchronous?'
      },
      stimulus: {
        type: jsPsych.plugins.parameterType.HTML_STRING,
        pretty_name: 'Stimulus',
        default: undefined,
        description: 'The HTML string to be displayed'
      }
    }
  }

  plugin.trial = function (display_element, trial) {

    // display stimulus:
    // ---------------------------------------------
    var new_html = '<div id="jspsych-key-sequence-stimulus">' + trial.stimulus + '</div>';
    // draw
    display_element.innerHTML = new_html;

    // initialize trial variables:
    var startTime = performance.now();
    trial.post_trial_gap = 0;
    var return_val;

    if (trial.async) {
      var done = function (data) {
        return_val = data;
        end_trial();
      }
      trial.func(done);
    } else {
      return_val = trial.func();
      end_trial();
    }

    function end_trial() {
      var trial_data = return_val;
      trial_data.blockNum = jsPsych.timelineVariable('blockNum')();
      trial_data.trialNum = jsPsych.timelineVariable('trialNum')();
      trial_data.blockType = jsPsych.timelineVariable('blockType')();

      trial_data.startTime = startTime;
      trial.duration = performance.now() - startTime;

      jsPsych.finishTrial(trial_data);
    }
  };

  return plugin;
})();
