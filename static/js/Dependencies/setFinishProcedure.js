var buildFinishProcedure = function () {

  var endProcedureSlide = {
    type: 'html-keyboard-response',
    stimulus: '<div>This demo part is done.</div>',
    choices: jsPsych.NO_KEYS,
    data: { label: "all_done" },
  };

  // timeline for one trial, combine ifnodes and fixed events
  var finish_procedure = {
    timeline: [endProcedureSlide],
  };

  return finish_procedure;
};