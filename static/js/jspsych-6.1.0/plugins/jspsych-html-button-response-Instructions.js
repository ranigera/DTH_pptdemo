/**
 * jspsych-html-button-response
 * Josh de Leeuw
 *
 * plugin for displaying a stimulus and getting a keyboard response
 *
 * documentation: docs.jspsych.org
 *
 * Adapted by Rani Gera in January 2023
 **/

jsPsych.plugins["html-button-response-Instructions"] = (function () {

  var plugin = {};

  plugin.info = {
    name: 'html-button-response-Instructions',
    description: '',
    parameters: {
      stimulus: {
        type: jsPsych.plugins.parameterType.HTML_STRING,
        pretty_name: 'Stimulus',
        default: undefined,
        description: 'The HTML string to be displayed'
      },
      instructions_page: {
        type: jsPsych.plugins.parameterType.INT,
        pretty_name: 'Instructions page',
        default: undefined,
        description: 'The page number of the instructions'
      },
      durationToDisableInstructionsButtons: {
        type: jsPsych.plugins.parameterType.INT,
        pretty_name: 'Duration to disable COntinue button',
        default: undefined,
        description: 'The duration to disable the Continue button',
      },
      choices: {
        type: jsPsych.plugins.parameterType.STRING,
        pretty_name: 'Choices',
        default: undefined,
        array: true,
        description: 'The labels for the buttons.'
      },
      isNextDemoPhase: {
        type: jsPsych.plugins.parameterType.BOOL,
        pretty_name: 'Is next demo phase',
        default: false,
        description: 'If true, after this trial there is a demo phase.'
      },
      allowSkipDemo: {
        type: jsPsych.plugins.parameterType.BOOL,
        pretty_name: 'Allow skip demo',
        default: false,
        description: 'If true, then the user can skip the demo.'
      },
      button_html: {
        type: jsPsych.plugins.parameterType.STRING,
        pretty_name: 'Button HTML',
        default: '<button class="jspsych-btn">%choice%</button>',
        array: true,
        description: 'The html of the button. Can create own style.'
      },
      prompt: {
        type: jsPsych.plugins.parameterType.STRING,
        pretty_name: 'Prompt',
        default: null,
        description: 'Any content here will be displayed under the button.'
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
        description: 'How long to show the trial.'
      },
      margin_vertical: {
        type: jsPsych.plugins.parameterType.STRING,
        pretty_name: 'Margin vertical',
        default: '0px',
        description: 'The vertical margin of the button.'
      },
      margin_horizontal: {
        type: jsPsych.plugins.parameterType.STRING,
        pretty_name: 'Margin horizontal',
        default: '8px',
        description: 'The horizontal margin of the button.'
      },
      response_ends_trial: {
        type: jsPsych.plugins.parameterType.BOOL,
        pretty_name: 'Response ends trial',
        default: true,
        description: 'If true, then trial will end when user responds.'
      },
    }
  }

  plugin.trial = function (display_element, trial) {

    // display stimulus
    var html = '<div id="jspsych-html-button-response-stimulus">' + trial.stimulus + '</div>';

    // add SkipDemo button if needed
    if (trial.isNextDemoPhase && trial.allowSkipDemo) {
      trial.choices.push("Skip demo");
    };

    //display buttons
    var buttons = [];
    if (Array.isArray(trial.button_html)) {
      if (trial.button_html.length == trial.choices.length) {
        buttons = trial.button_html;
      } else {
        console.error('Error in html-button-response plugin. The length of the button_html array does not equal the length of the choices array');
      }
    } else {
      for (var i = 0; i < trial.choices.length; i++) {
        buttons.push(trial.button_html.replace('button', `button id="${trial.choices[i]}"`)); // CHANGED by RANI
      }
    }
    html += '<div id="jspsych-html-button-response-btngroup">';
    for (var i = 0; i < trial.choices.length; i++) {
      var str = buttons[i].replace(/%choice%/g, trial.choices[i]);
      html += '<div class="jspsych-html-button-response-button" style="display: inline-block; margin:' + trial.margin_vertical + ' ' + trial.margin_horizontal + '" id="jspsych-html-button-response-button-' + i + '" data-choice="' + i + '">' + str + '</div>';
    }
    html += '</div>';

    //show prompt if there is one
    if (trial.prompt !== null) {
      html += trial.prompt;
    }
    display_element.innerHTML = html;

    // initialize trial variables:
    // ---------------------------------------------
    var startTime = performance.now();
    var mousePress_events = [];
    var backButton = trial.choices[0];
    var continueButton = trial.choices[1];
    if (trial.isNextDemoPhase && trial.allowSkipDemo) {
      var skipDemoButton = trial.choices[2];
    };

    // handle buttons:
    document.getElementById(continueButton).style.opacity = "0.5";
    setTimeout(function () {
      document.getElementById(continueButton).style.opacity = "1";
    }, trial.durationToDisableInstructionsButtons);

    // add event listeners to buttons
    for (var i = 0; i < trial.choices.length; i++) {
      display_element.querySelector('#jspsych-html-button-response-button-' + i).addEventListener('click', function (e) {
        if (e.target.id == "Back" || e.target.id == "Continue" || e.target.id == "Skip demo") { // added by Rani to handle a bug that place another set of invisible button
          mousePress_events.push({ x: e.clientX, y: e.clientY, rt: performance.now() - startTime, pressed_on: e.target.id });
          var choice = e.currentTarget.getAttribute('data-choice'); // don't use dataset for jsdom compatibility
          after_response(choice);
        } else {
          e.preventDefault()
        }
      });
    }

    document.addEventListener("click", recordMouseClick);

    // store response
    var response = {
      rt: null,
      button: null
    };

    // function to handle responses by the subject
    function after_response(choice) {

      var chosen_button = trial.choices[choice]
      if ((chosen_button == backButton && trial.instructions_page == 1) ||
        (chosen_button == continueButton && performance.now() - startTime < trial.durationToDisableInstructionsButtons)) {
        return
      }

      // measure rt
      var end_time = performance.now();
      var rt = end_time - startTime;
      response.button = choice;
      response.rt = rt;

      // after a valid response, the stimulus will have the CSS class 'responded'
      // which can be used to provide visual feedback that a response was recorded
      display_element.querySelector('#jspsych-html-button-response-stimulus').className += ' responded';

      // disable all the buttons after a response
      var btns = document.querySelectorAll('.jspsych-html-button-response-button button');
      for (var i = 0; i < btns.length; i++) {
        //btns[i].removeEventListener('click');
        btns[i].setAttribute('disabled', 'disabled');
      }

      if (trial.response_ends_trial) {
        end_trial();
      }
    };

    // function to end trial when it is time
    function end_trial() {

      // kill any remaining setTimeout handlers
      jsPsych.pluginAPI.clearAllTimeouts();
      document.removeEventListener("click", recordMouseClick);

      // gather the data to store for the trial
      var trial_data = {
        "instructions_page": trial.instructions_page,
        "button_pressed": response.button,

        "mousePress_events": mousePress_events,
        "startTime": startTime,
        "duration": performance.now() - startTime,
      };

      // clear the display
      display_element.innerHTML = '';

      // move on to the next trial
      jsPsych.finishTrial(trial_data);
    };

    function recordMouseClick(event) {
      if (event.target.id == "Back" || event.target.id == "Continue") { return }
      mousePress_events.push({ x: event.clientX, y: event.clientY, rt: performance.now() - startTime });
    }

    // hide image if timing is set
    if (trial.stimulus_duration !== null) {
      jsPsych.pluginAPI.setTimeout(function () {
        display_element.querySelector('#jspsych-html-button-response-stimulus').style.visibility = 'hidden';
      }, trial.stimulus_duration);
    }

    // end trial if time limit is set
    if (trial.trial_duration !== null) {
      jsPsych.pluginAPI.setTimeout(function () {
        end_trial();
      }, trial.trial_duration);
    }
  };

  return plugin;
})();
