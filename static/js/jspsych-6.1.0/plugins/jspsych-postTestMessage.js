/* jspsych-instructions.js
 * Josh de Leeuw
 *
 * This plugin displays text (including HTML formatted strings) during the experiment.
 * Use it to show instructions, provide performance feedback, etc...
 *
 *
 * documentation: docs.jspsych.org
 *
 *
 */

jsPsych.plugins.postTestMessage = (function () {

  var plugin = {};

  plugin.info = {
    name: 'postTestMessage',
    description: '',
    parameters: {
      page: {
        type: jsPsych.plugins.parameterType.HTML_STRING,
        pretty_name: 'Page',
        default: undefined,
        array: true,
        description: 'Each element of the array is the content for a single page.'
      },
      button_label_previous: {
        type: jsPsych.plugins.parameterType.STRING,
        pretty_name: 'Button label previous',
        default: 'Previous',
        description: 'The text that appears on the button to go backwards.'
      },
      button_label_next: {
        type: jsPsych.plugins.parameterType.STRING,
        pretty_name: 'Button label next',
        default: 'Next',
        description: 'The text that appears on the button to go forwards.'
      }
    }
  }

  plugin.trial = function (display_element, trial) {

    var html = trial.page;
    var nav_html = "<div class='jspsych-instructions-nav' style='padding: 10px 0px;'>";
    nav_html += "<button id='jspsych-instructions-next' class='endOfInstructionsButton'>" + trial.button_label_next + "</button></div>";
    html += nav_html;
    display_element.innerHTML = html;
    display_element.querySelector('#jspsych-instructions-next').addEventListener('click', btnListener);

    // start time
    var startTime = performance.now();

    function btnListener(evt) {
      evt.target.removeEventListener('click', btnListener);
      if (this.id === 'jspsych-instructions-next') {
        endTrial();
      }
    }

    function endTrial() {

      // gather the data to store for the trial
      var trial_data = {
        "rt": performance.now() - startTime,
        "startTime": startTime,
      };

      // clear the display
      display_element.innerHTML = '';

      // move on to the next trial
      jsPsych.finishTrial(trial_data);
    }
  };

  return plugin;
})();
