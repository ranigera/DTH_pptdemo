// taken from the (deleted) file orderVars.js
var taskNum = 2;
var questionnaireNum = 1;


var req = true;


// event to display instruction images
var questionnaireStart = {
    type: "html-keyboard-response",
    stimulus: "<body><div>We will now ask you to complete a few short questionnaires. Please note, our research depends on you answering honestly and accurately. These questionnaires include scoring that indicates whether or not they have been filled consistently. If test scoring indicates that responses were entered inconsistently, you will not receive a bonus payment. <br /><br /> Press the spacebar to begin.</div></body>",
    choices: [jsPsych.pluginAPI.convertKeyCharacterToKeyCode('space')],
    trial_duration: null,
    response_ends_trial: true,
};


var AUDIToptions = [
    [' Never', ' Monthly or less', ' 2 to 4 times a month', ' 2 to 4 times a week', ' 4 or more times a week'],
    [' 1 or 2', ' 3 or 4', ' 5 or 6', ' 7, 8, or 9', ' 10 or more'],
    [' Never', ' Less than monthly', ' Monthly', ' Weekly', ' Daily or almost daily'],
    [' Never', ' Less than monthly', ' Monthly', ' Weekly', ' Daily or almost daily'],
    [' Never', ' Less than monthly', ' Monthly', ' Weekly', ' Daily or almost daily'],
    [' Never', ' Less than monthly', ' Monthly', ' Weekly', ' Daily or almost daily'],
    [' Never', ' Less than monthly', ' Monthly', ' Weekly', ' Daily or almost daily'],
    [' Never', ' Less than monthly', ' Monthly', ' Weekly', ' Daily or almost daily'],
    [' No', ' Yes, but not in the last year', ' Yes, during the last year'],
    [' No', ' Yes, but not in the last year', ' Yes, during the last year']
];
var AlcoholUseDisordersIdentificationTest = {
    type: 'survey-multi-choice',
    preamble: '<br><p align="left">' +
        'For each question, please select the answer that is correct for you. (See <a href="https://pubs.niaaa.nih.gov/publications/Practitioner/pocketguide/pocket_guide2.htm" target="_blank">here</a> for the definition of a standard drink.)' +
        '</p>',
    questions: [
        { prompt: "How often do you have a drink containing alcohol?", options: AUDIToptions[0], required: req },
        { prompt: "How many drinks containing alcohol do you have on a typical day when you are drinking?", options: AUDIToptions[1], required: req },
        { prompt: "How often do you have six or more drinks on one occasion?", options: AUDIToptions[2], required: req },
        { prompt: "How often during the last year have you found that you were not able to stop drinking once you had started?", options: AUDIToptions[3], required: req },
        { prompt: "How often during the last year have you failed to do what was normally expected of you because of drinking?", options: AUDIToptions[4], required: req },
        { prompt: "How often during the last year have you needed a first drink in the morning to get yourself going after a heavy drinking session?", options: AUDIToptions[5], required: req },
        { prompt: "How often during the last year have you had a feeling of guilt or remorse after drinking?", options: AUDIToptions[6], required: req },
        { prompt: "How often during the last year have you been unable to remember what happened the night before because of your drinking?", options: AUDIToptions[7], required: req },
        { prompt: "Have you or someone else been injured because of your drinking?", options: AUDIToptions[8], required: req },
        { prompt: "Has a relative, friend, doctor, or other health care worker been concerned about your drinking or suggested you cut down?", options: AUDIToptions[9], required: req }
    ],
    data: { label: "questionnaire", questionnaire: "AUDIT" },
    on_load: function () {
        let form = document.querySelector("#jspsych-survey-multi-choice-form");
        form.appendChild(document.createElement('br'));
        form.appendChild(document.createElement('br'));
        let options = document.getElementsByClassName("jspsych-survey-multi-choice-option");
        for (i = 0; i < options.length; i++) options[i].className += " S";
        let questions = document.getElementsByClassName("survey-multi-choice");
        for (i = 0; i < questions.length; i++) questions[i].className += " M";
    },
    on_finish: function (data) {
        psiTurk.recordTrialData(data);
    }
};

var AESlabels = ['Not at all', 'Slightly', 'Somewhat', 'A lot'];
var ApathyEvaluationScale = {
    type: 'survey-likert',
    preamble: '<br><p>' +
        '<span class="line">For each statement, please select the answer that best describes your thoughts, feelings, and activity in the past <u>4 weeks</u>.</span>' +
        '</p>',
    questions: [
        { prompt: "I am interested in things.", labels: AESlabels, required: req },
        { prompt: "I get things done during the day.", labels: AESlabels, required: req },
        { prompt: "Getting things started on my own is important to me.", labels: AESlabels, required: req },
        { prompt: "I am interested in having new experiences.", labels: AESlabels, required: req },
        { prompt: "I am interested in learning new things.", labels: AESlabels, required: req },
        { prompt: "I put little effort into anything.", labels: AESlabels, required: req },
        { prompt: "I approach life with intensity.", labels: AESlabels, required: req },
        { prompt: "Seeing a job through to the end is important to me.", labels: AESlabels, required: req },
        { prompt: "I spend time doing things that interest me.", labels: AESlabels, required: req },
        { prompt: "Someone has to tell me what to do each day.", labels: AESlabels, required: req },
        { prompt: "I am less concerned about my problems than I should be.", labels: AESlabels, required: req },
        { prompt: "I have friends.", labels: AESlabels, required: req },
        { prompt: "Getting together with friends is important to me.", labels: AESlabels, required: req },
        { prompt: "When something good happens, I get excited.", labels: AESlabels, required: req },
        { prompt: "I have an accurate understanding of my problems.", labels: AESlabels, required: req },
        { prompt: "Getting things done during the day is important to me.", labels: AESlabels, required: req },
        { prompt: "I have initiative.", labels: AESlabels, required: req },
        { prompt: "I have motivation.", labels: AESlabels, required: req }
    ],
    data: { label: "questionnaire", questionnaire: "AES" },
    on_load: function () {
        let form = document.querySelector("#jspsych-survey-likert-form");
        form.appendChild(document.createElement('br'));
        form.appendChild(document.createElement('br'));
    },
    on_finish: function (data) {
        psiTurk.recordTrialData(data);
    }
};

var BarrattLabels = ['Rarely', 'Occasionally', 'Often', 'Almost always / Always'];
var BarrattImpulsivenessScale = {
    type: 'survey-likert',
    preamble: '<br><p>' +
        '<span class="line">People differ in the ways they act and think in different situations.&nbsp</span>' +
        '<span class="line">This is a test to measure some of the ways in which you act and think.&nbsp</span>' +
        '<span class="line">Read each statement and select the answer that fits you best.&nbsp</span>' +
        '<span class="line">Do not spend too much time on any statement.&nbsp</span>' +
        '<span class="line">Answer quickly and honestly.</span>' +
        '</p>',
    questions: [
        { prompt: "I plan tasks carefully.", labels: BarrattLabels, required: req },
        { prompt: "I do things without thinking.", labels: BarrattLabels, required: req },
        { prompt: "I make-up my mind quickly.", labels: BarrattLabels, required: req },
        { prompt: "I am happy-go-lucky.", labels: BarrattLabels, required: req },
        { prompt: "I don\'t \"pay attention\".", labels: BarrattLabels, required: req },
        { prompt: "I have \"racing\" thoughts.", labels: BarrattLabels, required: req },
        { prompt: "I plan trips well ahead of time.", labels: BarrattLabels, required: req },
        { prompt: "I am self controlled.", labels: BarrattLabels, required: req },
        { prompt: "I concentrate easily.", labels: BarrattLabels, required: req },
        { prompt: "I save regularly.", labels: BarrattLabels, required: req },
        { prompt: "I \"squirm\" at plays or lectures.", labels: BarrattLabels, required: req },
        { prompt: "I am a careful thinker.", labels: BarrattLabels, required: req },
        { prompt: "I plan for job security.", labels: BarrattLabels, required: req },
        { prompt: "I say things without thinking.", labels: BarrattLabels, required: req },
        { prompt: "I like to think about complex problems.", labels: BarrattLabels, required: req },
        { prompt: "I change jobs.", labels: BarrattLabels, required: req },
        { prompt: "I act \"on impulse.\"", labels: BarrattLabels, required: req },
        { prompt: "I get easily bored when solving thought problems.", labels: BarrattLabels, required: req },
        { prompt: "I act on the spur of the moment.", labels: BarrattLabels, required: req },
        { prompt: "I am a steady thinker.", labels: BarrattLabels, required: req },
        { prompt: "I change residences.", labels: BarrattLabels, required: req },
        { prompt: "I buy things on impulse.", labels: BarrattLabels, required: req },
        { prompt: "I can only think about one thing at a time.", labels: BarrattLabels, required: req },
        { prompt: "I change hobbies.", labels: BarrattLabels, required: req },
        { prompt: "I spend or charge more than I earn.", labels: BarrattLabels, required: req },
        { prompt: "I often have extraneous thoughts when thinking.", labels: BarrattLabels, required: req },
        { prompt: "I am more interested in the present than the future.", labels: BarrattLabels, required: req },
        { prompt: "I am restless at the theater or lectures.", labels: BarrattLabels, required: req },
        { prompt: "I like puzzles.", labels: BarrattLabels, required: req },
        { prompt: "I am future oriented.", labels: BarrattLabels, required: req },
    ],
    data: { label: "questionnaire", questionnaire: "Barratt" },
    on_load: function () {
        let form = document.querySelector("#jspsych-survey-likert-form");
        form.appendChild(document.createElement('br'));
        form.appendChild(document.createElement('br'));
    },
    on_finish: function (data) {
        psiTurk.recordTrialData(data);
    }
};


var BDIoptions = [
    [" I do not feel sad.", "  I feel sad much of the time.", "  I feel sad all the time.", " I am so sad or unhappy that I can't stand it."],
    [" I am not discouraged about my future.", " I feel more discouraged about my future than I used to be.", " I do not expect things to work out for me.", " I feel my future is hopeless and will only get worse."],
    [" I do not feel like a failure.", " I have failed more than I should have.", " As I look back, I see a lot of failures.", "  I feel I am a total failure as a person."],
    [" I get as much pleasure as I ever did from the things I enjoy.", " I don't enjoy things as much as I used to.", " I get very little pleasure from the things I used to enjoy.", " I can't get any pleasure from the things I used to enjoy."],
    [" I don't feel particularly guilty.", " I feel guilty over many things I have done or should have done.", " I feel quite guilty most of the time.", " I feel guilty all of the time."],
    [" I don't feel I am being punished.", "  I feel I may be punished.", " I expect to be punished.", " I feel like I am being punished."],
    [" I feel the same about myself as ever.", " I have lost confidence in myself.", " I am disappointed in myself.", " I dislike myself."],
    [" I don't criticize or blame myself more than usual.", " I am more critical of myself than I used to be.", " I criticize myself for all my faults.", " I blame myself for everything bad that happens."],
    [" I don't have any thoughts of killing myself.", " I have thoughts of killing myself, but I would not carry them out.", " I would like to kill myself.", " I would kill myself if I had the chance."],
    [" I don't cry anymore than I used to.", " I cry more than I used to.", "  I cry over every little thing.", " I feel like crying, but I can't."],
    [" I am no more restless or wound up than usual.", " I feel more restless or wound up than usual.", " I am so restless or agitated that it's hard to stay still.", " I am so restless or agitated that I have to keep moving or doing something."],
    [" I have not lost interest in other people or activities.", "  I am less interested in other people or things than before.", " I have lost most of my interest in other people or things.", " It's hard to get interested in anything."],
    [" I make decisions about as well as ever.", " I find it more difficult to make decisions than usual.", " I have much greater difficulty in making decisions than I used to.", " I have trouble making any decisions."],
    [" Don't select this option.", " Select the last option.", " If you are paying attention.", " Select this option."],
    [" I do not feel I am worthless.", " I don't consider myself as worthwhile and useful as I used to.", " I feel more worthless as compared to other people.", " I feel utterly worthless."],
    [" I have as much energy as ever.", " I have less energy than I used to have.", " I don't have enough energy to do very much.", " I don't have enough energy to do anything."],
    [" I have not experienced any change in my sleeping pattern.", " I sleep somewhat more than usual.", " I sleep somewhat less than usual.", " I sleep a lot  more than usual.", " I sleep a lot less than usual.", " I sleep most of the day.", " I wake up 1-2 hours early and can't get back to sleep."],
    [" I am no more irritable than usual.", " I am more irritable than usual.", " I am much more irritable than usual.", " I am irritable all the time."],
    [" I have not experienced any change in my appetite.", " My appetite is somewhat less than usual.", " My appetite is somewhat greater than usual.", " My appetite is much less than before.", " My appetite is much greater than usual.", " I have no appetite at all.", " I crave food all the time."],
    [" I can concentrate as well as ever.", " I can't concentrate as well as usual.", " It's hard to keep my mind on anything for very long.", " I find I can't concentrate on anything."],
    [" I am no more tired or fatigued than usual.", " I get more tired or fatigued more easily than usual.", " I am too tired or fatigued to do a lot of the things I used to do.", " I am too tired or fatigued to do a most of the things I used to do."],
    [" I have not noticed any recent changes in my interest in sex.", " I am less interested in sex than I used to be.", " I am much less interested in sex now.", " I have lost interest in sex completely."]
];
var BeckDepressionInventory_II = {
    type: 'survey-multi-choice',
    preamble: '<br><p align="left">' +
        '<span class="line">The next section consists of 21 groups of statements.&nbsp</span>' +
        '<span class="line">Please read each group of statements carefully, and then pick out the one statement in each group that best describes the way you have been feeling during the past <u>2 weeks</u>, including today.&nbsp</span>' +
        '<br><span class="line">If several statements in the group seem to apply equally well, pick the furthest one down for that group.</span>' +
        '<br></p>',
    questions: [
        { prompt: "Sadness", options: BDIoptions[0], required: req },
        { prompt: "Pessimism", options: BDIoptions[1], required: req },
        { prompt: "Past failure", options: BDIoptions[2], required: req },
        { prompt: "Loss of pleasure", options: BDIoptions[3], required: req },
        { prompt: "Guilty feelings", options: BDIoptions[4], required: req },
        { prompt: "Punishment feelings", options: BDIoptions[5], required: req },
        { prompt: "Self-dislike", options: BDIoptions[6], required: req },
        { prompt: "Self-criticalness", options: BDIoptions[7], required: req },
        { prompt: "Suicidal thoughts or wishes", options: BDIoptions[8], required: req },
        { prompt: "Crying", options: BDIoptions[9], required: req },
        { prompt: "Agitation", options: BDIoptions[10], required: req },
        { prompt: "Loss of interest", options: BDIoptions[11], required: req },
        { prompt: "Indecisiveness", options: BDIoptions[12], required: req },
        { prompt: "Worthlessness", options: BDIoptions[13], required: req },
        { prompt: "Worthlessness", options: BDIoptions[14], required: req },
        { prompt: "Loss of energy", options: BDIoptions[15], required: req },
        { prompt: "Changes in sleeping pattern", options: BDIoptions[16], required: req },
        { prompt: "Irritability", options: BDIoptions[17], required: req },
        { prompt: "Changes in appetite", options: BDIoptions[18], required: req },
        { prompt: "Concentration difficulty", options: BDIoptions[19], required: req },
        { prompt: "Tiredness or fatigue", options: BDIoptions[20], required: req },
        { prompt: "Loss of interest in sex", options: BDIoptions[21], required: req }
    ],
    data: { label: "questionnaire", questionnaire: "BDI-II" },
    on_load: function () {
        let form = document.querySelector("#jspsych-survey-multi-choice-form");
        form.appendChild(document.createElement('br'));
        form.appendChild(document.createElement('br'));
        let options = document.getElementsByClassName("jspsych-survey-multi-choice-option");
        for (i = 0; i < options.length; i++) options[i].className += " S";
        let questions = document.getElementsByClassName("survey-multi-choice");
        for (i = 0; i < questions.length; i++) questions[i].className += " M";
    },
    on_finish: function (data) {
        psiTurk.recordTrialData(data);
    }
};

var BISBASlabels = ['Very true for me', 'Somewhat true for me', 'Somewhat false for me', 'Very false for me'];
var BehavioralInhibitionActivationScale = {
    type: 'survey-likert',
    preamble: '<br><p>' +
        '<span class="line">Each item of this questionnaire is a statement that a person may either agree with or disagree with.&nbsp</span>' +
        '<span class="line">For each item, indicate how much you agree or disagree with what the item says.&nbsp</span>' +
        '<span class="line">Please be as accurate and honest as you can be.&nbsp</span>' +
        '<br><span class="line">Respond to each item as if it were the only item.&nbsp</span>' +
        '<span class="line">That is, don\'t worry about being "consistent" in your responses.</span>' +
        '</p>',
    questions: [
        { prompt: "A person's family is the most important thing in life.", labels: BISBASlabels, required: req },
        { prompt: "Even if something bad is about to happen to me, I rarely experience fear or nervousness.", labels: BISBASlabels, required: req },
        { prompt: "I go out of my way to get things I want.", labels: BISBASlabels, required: req },
        { prompt: "When I'm doing well at something I love to keep at it.", labels: BISBASlabels, required: req },
        { prompt: "I'm always willing to try something new if I think it will be fun.", labels: BISBASlabels, required: req },
        { prompt: "How I dress is important to me.", labels: BISBASlabels, required: req },
        { prompt: "When I get something I want, I feel excited and energized.", labels: BISBASlabels, required: req },
        { prompt: "Criticism or scolding hurts me quite a bit.", labels: BISBASlabels, required: req },
        { prompt: "When I want something I usually go all-out to get it.", labels: BISBASlabels, required: req },
        { prompt: "I will often do things for no other reason than that they might be fun.", labels: BISBASlabels, required: req },
        { prompt: "It's hard for me to find the time to do things such as get a haircut.", labels: BISBASlabels, required: req },
        { prompt: "If I see a chance to get something I want I move on it right away.", labels: BISBASlabels, required: req },
        { prompt: "I feel pretty worried or upset when I think or know somebody is angry at me.", labels: BISBASlabels, required: req },
        { prompt: "When I see an opportunity for something I like I get excited right away.", labels: BISBASlabels, required: req },
        { prompt: "I often act on the spur of the moment.", labels: BISBASlabels, required: req },
        { prompt: "If I think something unpleasant is going to happen I usually get pretty \"worked up.\"", labels: BISBASlabels, required: req },
        { prompt: "I often wonder why people act the way they do.", labels: BISBASlabels, required: req },
        { prompt: "When good things happen to me, it affects me strongly.", labels: BISBASlabels, required: req },
        { prompt: "I feel worried when I think I have done poorly at something important.", labels: BISBASlabels, required: req },
        { prompt: "I crave excitement and new sensations.", labels: BISBASlabels, required: req },
        { prompt: "When I go after something I use a \"no holds barred\" approach.", labels: BISBASlabels, required: req },
        { prompt: "I have very few fears compared to my friends.", labels: BISBASlabels, required: req },
        { prompt: "It would excite me to win a contest.", labels: BISBASlabels, required: req },
        { prompt: "Leave this question blank.", labels: BISBASlabels, required: false },
        { prompt: "I worry about making mistakes.", labels: BISBASlabels, required: req }
    ],
    data: { label: "questionnaire", questionnaire: "BIS/BAS" },
    on_load: function () {
        let form = document.querySelector("#jspsych-survey-likert-form");
        form.appendChild(document.createElement('br'));
        form.appendChild(document.createElement('br'));
    },
    on_finish: function (data) {
        psiTurk.recordTrialData(data);
    }
};


var COHSlabels = [' Strongly disagree', ' Mildly disagree', ' Undecided', ' Mildly agree', ' Strongly agree'];
var CreaturesOfHabitScale = {
    type: 'survey-likert',
    preamble: '<br><p>' +
        '<span class="line">Here are some statements relating to behaviors, feelings, or preferences that some people may have.&nbsp</span>' +
        '<span class="line">Please indicate the extent to which you agree with each statement with regard to yourself.&nbsp</span>' +
        '<span class="line">Please answer honestly, as there are no right or wrong answers.</span>' +
        '</p>',
    questions: [
        { prompt: "I like to park my car or bike always in the same place. ", labels: COHSlabels, required: req },
        { prompt: "I generally cook with the same spices/flavorings. ", labels: COHSlabels, required: req },
        { prompt: "When walking past a plate of sweets or biscuits, I can't resist taking one.", labels: COHSlabels, required: req },
        { prompt: "I tend to go to bed at roughly the same time every night.", labels: COHSlabels, required: req },
        { prompt: "I often take a snack while on the go (e.g. when driving, walking down the street, or surfing the web).", labels: COHSlabels, required: req },
        { prompt: "I quite happily work within my comfort zone rather than challenging myself,  if I don't have to. ", labels: COHSlabels, required: req },
        { prompt: "I tend to do things in the same order every morning (e.g. get up, go to the toilet, have a coffee...).", labels: COHSlabels, required: req },
        { prompt: "Eating crisps or biscuits straight out of the packet is typical of me. ", labels: COHSlabels, required: req },
        { prompt: "Whenever I go into the kitchen, I typically look in the fridge. ", labels: COHSlabels, required: req },
        { prompt: "I always try to get the same seat in places such as on the bus, in the cinema, or in church. ", labels: COHSlabels, required: req },
        { prompt: "I often find myself finishing off a packet of biscuits just because it is lying there.", labels: COHSlabels, required: req },
        { prompt: "Select 'Strongly agree' for this question.", labels: COHSlabels, required: req }, // catch question
        { prompt: "I normally buy the same foods from the same grocery store.", labels: COHSlabels, required: req },
        { prompt: "I rely on what is tried and tested rather than exploring something new.", labels: COHSlabels, required: req },
        { prompt: "I generally eat the same things for breakfast every day.", labels: COHSlabels, required: req },
        { prompt: "I tend to like routine.", labels: COHSlabels, required: req },
        { prompt: "I usually treat myself to a snack at the end of the workday.", labels: COHSlabels, required: req },
        { prompt: "In a restaurant, I tend to order dishes that I am familiar with.", labels: COHSlabels, required: req },
        { prompt: "I am one of those people who get really annoyed by last minute cancellations.", labels: COHSlabels, required: req },
        { prompt: "I often find myself eating without being aware of it.", labels: COHSlabels, required: req },
        { prompt: "I usually sit at the same place at the dinner table.", labels: COHSlabels, required: req },
        { prompt: "I often find myself running on 'autopilot', and then wonder why I ended up in a particular place or doing something that I did not intend to do.", labels: COHSlabels, required: req },
        { prompt: "I always follow a certain order when preparing a meal.", labels: COHSlabels, required: req },
        { prompt: "Television makes me particularly prone to uncontrolled eating.", labels: COHSlabels, required: req },
        { prompt: "I tend to stick with the version of the software package that I am familiar with for as long as I can.", labels: COHSlabels, required: req },
        { prompt: "I often find myself opening up a cabinet to take a snack.", labels: COHSlabels, required: req },
        { prompt: "I am prone to eating more when I feel stressed.", labels: COHSlabels, required: req },
        { prompt: "I find comfort in regularity.", labels: COHSlabels, required: req }
    ],
    data: { label: "questionnaire", questionnaire: "COHS" },
    on_load: function () {
        let form = document.querySelector("#jspsych-survey-likert-form");
        form.appendChild(document.createElement('br'));
        form.appendChild(document.createElement('br'));
    },
    on_finish: function (data) {
        psiTurk.recordTrialData(data);
    }
};

var EDEQ1labels = ['No days', '1-5 days', '6-12 days', '13-15 days', '16-22 days', '23-27 days', 'Every day'];
var EDEQpage1 = {
    type: 'survey-likert',
    preamble: '<br><p>' +
        '<span class="line">The following questions are concerned with the past <u>four weeks</u> (28 days) only.&nbsp</span>' +
        '<span class="line">Please read each question carefully.&nbsp</span>' +
        '<span class="line">For each item, please select the appropriate answer below.&nbsp</span>' +
        '<br><span class="line">Remember that the questions refer to the past four weeks (28 days) only.</span></p>' +
        '<br /><br />On how many of the past 28 days ......', // '<br>For each item, please select the appropriate answer. Remember that the questions only refer to the past four weeks (28 days) only.</p>',
    questions: [
        { prompt: "Have you been deliberately <u>trying</u> to limit the amount of food you eat to influence your shape or weight (whether or not you have succeeded)?", labels: EDEQ1labels, required: req },
        { prompt: "Have you gone for long periods of time (8 waking hours or more) without eating anything at all in order to influence your shape or weight?", labels: EDEQ1labels, required: req },
        { prompt: "Have you <u>tried</u> to exclude from your diet any foods that you like in order to influence your shape or weight (whether or not you have succeeded)?", labels: EDEQ1labels, required: req },
        { prompt: "Have you <u>tried</u> to follow definite rules regarding your eating (for example, a calorie limit) in order to influence your shape or weight (whether or not you have succeeded)?", labels: EDEQ1labels, required: req },
        { prompt: "Have you had a definite desire to have any <u>empty</u> stomach with the aim of influencing your shape or weight?", labels: EDEQ1labels, required: req },
        { prompt: "Have you had a definite desire to have a <u>totally flat</u> stomach?", labels: EDEQ1labels, required: req },
        { prompt: "Has thinking about <u>food, eating, or calories</u> made it very difficult to concentrate on things you are interested in (for example, working, following a conversation, or reading)?", labels: EDEQ1labels, required: req },
        { prompt: "Has thinking about <u>shape or weight</u> made it very difficult to concentrate on things you are interested in (for example, working, following a conversation, or reading)?", labels: EDEQ1labels, required: req },
        { prompt: "Have you had a definite fear of losing control over eating?", labels: EDEQ1labels, required: req },
        { prompt: "Have you had a definite fear that you might gain weight?", labels: EDEQ1labels, required: req },
        { prompt: "Have you felt fat?", labels: EDEQ1labels, required: req },
        { prompt: "Have you had a strong desire to lose weight?", labels: EDEQ1labels, required: req },
    ],
    data: { label: "questionnaire", questionnaire: "EDEQ1" },
    on_load: function () {
        let form = document.querySelector("#jspsych-survey-likert-form");
        form.appendChild(document.createElement('br'));
        form.appendChild(document.createElement('br'));
    },
    on_finish: function (data) {
        psiTurk.recordTrialData(data);
    }
};
var EDEQpage2 = {
    type: 'survey-text',
    preamble: '<br><p>' +
        '<span class="line">Please fill in the appropriate number in the boxes.&nbsp</span>' +
        '<br><span class="line">Remember that the questions only refer to the past four weeks (28 days).</span>' +
        '</p>',
    questions: [
        { prompt: "Over the past 28 days, how many <u>times</u> have you eaten what other people would regard as an <u>unusually large amount of food</u> (given the circumstances)?", required: req, rows: 1, columns: 10 },
        { prompt: "....On how many of these times did you have a sense of having lost control over your eating (at the time that you were eating)?", required: false, rows: 1, columns: 10 },
        { prompt: "<span class=\"line\">Over the past 28 days, on how many <u>DAYS</u> have such episodes of overeating occurred&nbsp</span><span class=\"line\">(i.e. you have eaten an unusually large amount of food and have had a sense of loss of control at the time)?</span>", required: req, rows: 1, columns: 10 },
        { prompt: "Over the past 28 days, on how many <u>times</u> have you made yourself sick (vomit) as a means of controlling your shape or weight?", required: req, rows: 1, columns: 10 },
        { prompt: "Over the past 28 days, on how many <u>times</u> have you taken laxatives as a means of controlling your shape or weight?", required: req, rows: 1, columns: 10 },
        { prompt: "Over the past 28 days, on how many <u>times</u> have you exercised in a \"driven\" or \"compulsive\" way as a means of controlling your weight, shape or amount of fat or to burn off calories?", required: req, rows: 1, columns: 10 }
    ],
    data: { label: "questionnaire", questionnaire: "EDEQ2" },
    on_load: function () {
        let form = document.querySelector("#jspsych-content");
        form.appendChild(document.createElement('br'));
        form.appendChild(document.createElement('br'));
        let questions = document.getElementsByClassName("jspsych-survey-text");
        for (i = 0; i < questions.length; i++) questions[i].className += " M";
    },
    on_finish: function (data) {
        psiTurk.recordTrialData(data);
    }
};
var EDEQ3options = [
    ['No days', '1-5 days', '6-12 days', '13-15 days', '16-22 days', '23-27 days', 'Every day'],
    ['None of the times', 'A few of the times', 'Less than half', 'Half of the times', 'More than half', 'Most of the time', 'Every time'],
    ['Not at all', ' ', 'Slightly', ' ', 'Moderately', ' ', 'Markedly']
];
var EDEQpage3 = {
    type: 'survey-likert',
    preamble: '<br><p>' +
        '<span class="line">Please select the appropriate answer.&nbsp</span>' +
        '<br><span class="line"><u>Please note that for these questions the term “binge eating” means</u> eating what others would regard as an unusually large amount of food for the circumstances, accompanied by a sense of having lost control over eating.</span>' +
        '</p>',
    questions: [
        { prompt: "<span class=\"line\">Over the past 28 days, on how many days have you eaten in secret (i.e., furtively)?&nbsp</span><br><span class=\"line\">Do not count episodes of binge eating</span>", labels: EDEQ3options[0], required: req },
        { prompt: "<span class=\"line\">On what proportion of the times that you have eaten have you felt guilty (felt that you've done wrong) because of its effect on your shape or weight?&nbsp</span><br><span class=\"line\">Do not count episodes of binge eating</span>", labels: EDEQ3options[1], required: req },
        { prompt: "<span class=\"line\">Over the past 28 days, how concerned have you been about other people seeing you eat?&nbsp</span><br><span class=\"line\">Do not count episodes of binge eating</span>", labels: EDEQ3options[2], required: req },
    ],
    data: { label: "questionnaire", questionnaire: "EDEQ3" },
    on_load: function () {
        let form = document.querySelector("#jspsych-survey-likert-form");
        form.appendChild(document.createElement('br'));
        form.appendChild(document.createElement('br'));
    },
    on_finish: function (data) {
        psiTurk.recordTrialData(data);
    }
};

var EDEQ4labels = ['Not at all', ' ', 'Slightly', ' ', 'Moderately', ' ', 'Markedly'];
var EDEQpage4 = {
    type: 'survey-likert',
    preamble: '<br><p>' +
        '<span class="line">For each item, please select the appropriate answer below.&nbsp</span>' +
        '<br><span class="line">Remember that the questions refer to the past four weeks (28 days) only</span></p>' +
        '<br /><br />On how many of the past 28 days ......',
    questions: [
        { prompt: "Has your <u>weight</u> influenced how you think about (judge) yourself as a person?", labels: EDEQ4labels, required: req },
        { prompt: "Has your <u>shape</u> influenced how you think about (judge) yourself as a person?", labels: EDEQ4labels, required: req },
        { prompt: "How much would it have upset you if you had been asked to weigh yourself once a week (no more, or less, often) for the next four weeks?", labels: EDEQ4labels, required: req },
        { prompt: "How dissatisfied have you been with your <u>weight</u>?", labels: EDEQ4labels, required: req },
        { prompt: "How dissatisfied have you been with your <u>shape</u>?", labels: EDEQ4labels, required: req },
        { prompt: "How uncomfortable have you felt seeing your body (for example, seeing your shape in the mirror, in a shop window reflection, while undressing or taking a bath or shower)?", labels: EDEQ4labels, required: req },
        { prompt: "How uncomfortable have you felt about others seeing your shape or figure (for example, in communal changing rooms, when swimming, or wearing tight clothes?", labels: EDEQ4labels, required: req },
    ],
    data: { label: "questionnaire", questionnaire: "EDEQ4" },
    on_load: function () {
        let form = document.querySelector("#jspsych-survey-likert-form");
        form.appendChild(document.createElement('br'));
        form.appendChild(document.createElement('br'));
    },
    on_finish: function (data) {
        psiTurk.recordTrialData(data);
    }
};
var EDEQpage5 = {
    type: 'survey-text',
    preamble: 'Please answer the following questions.<br><br>',
    questions: [
        { prompt: "What is your current weight in pounds? (If you are not sure, give a good estimate. Enter only the number.)", required: req, rows: 1, columns: 10 },
        { prompt: "What is your height in inches? (Estimate if necessary & enter only the number)", required: req, rows: 1, columns: 10 }
    ],
    data: { label: "questionnaire", questionnaire: "EDEQ5" },
    on_load: function () {
        let form = document.querySelector("#jspsych-content");
        form.appendChild(document.createElement('br'));
        form.appendChild(document.createElement('br'));
        let questions = document.getElementsByClassName("jspsych-survey-text");
        for (i = 0; i < questions.length; i++) questions[i].className += " M";
    },
    on_finish: function (data) {
        psiTurk.recordTrialData(data);
    }
};
var EDEQpage6 = {
    type: 'survey-multi-choice',
    preamble: '<br><p align="left">If female:</p>',
    questions: [
        { prompt: "Over the past three to four months have you missed any menstrual periods?", options: [" Yes", " No", " Not applicable"], required: req, },
    ],
    data: { label: "questionnaire", questionnaire: "EDEQ6" },
    on_load: function () {
        let form = document.querySelector("#jspsych-survey-multi-choice-form");
        form.appendChild(document.createElement('br'));
        form.appendChild(document.createElement('br'));
        let options = document.getElementsByClassName("jspsych-survey-multi-choice-option");
        for (i = 0; i < options.length; i++) options[i].className += " S";
        let questions = document.getElementsByClassName("survey-multi-choice");
        for (i = 0; i < questions.length; i++) questions[i].className += " M";
    },
    on_finish: function (data) {
        psiTurk.recordTrialData(data);
    }
};

var EDEQpage7 = {
    type: 'survey-multi-choice',
    preamble: '<br><p align="left">You answered that you have missed at least one menstrual period in the past three to four months.</p>',
    questions: [
        { prompt: "How many?", options: [" 1", " 2", " 3+"], required: req },
        { prompt: "Have you been taking the \"pill\"?", options: [" Yes", " No"], required: req },
    ],
    data: { label: "questionnaire", questionnaire: "EDEQ7" },
    on_load: function () {
        let form = document.querySelector("#jspsych-survey-multi-choice-form");
        form.appendChild(document.createElement('br'));
        form.appendChild(document.createElement('br'));
        let options = document.getElementsByClassName("jspsych-survey-multi-choice-option");
        for (i = 0; i < options.length; i++) options[i].className += " S";
        let questions = document.getElementsByClassName("survey-multi-choice");
        for (i = 0; i < questions.length; i++) questions[i].className += " M";
    },
    on_finish: function (data) {
        psiTurk.recordTrialData(data);
    }
};

var EDEQifNode = {
    timeline: [EDEQpage7],
    conditional_function: function () {
        let prev_data = jsPsych.data.get().last(1).values()[0];
        let response = JSON.parse(prev_data.responses);
        if (response.Q0 == " Yes") return true
        else return false
    }
};

var EatingDisorderEvaluationQuestionnaire = {
    timeline: [EDEQpage1, EDEQpage2, EDEQpage3, EDEQpage4, EDEQpage5, EDEQpage6, EDEQifNode]
};


var LSASoptions = [['None', 'Mild', 'Moderate', 'Severe'], ['Never (0%)', 'Occasionally (1-33%)', 'Often (34-67%)', 'Usually (68-100%)']];
var LSASpreamble = '<p>' +
    '<span class="line">This measure assesses the way that social phobia plays a role in your life across a variety of situations.&nbsp</span>' +
    '<span class="line">Read each situation carefully and answer two questions about that situation.&nbsp</span>' +
    '<br><span class="line">The first question asks how anxious or fearful you feel in the situation.&nbsp</span>' +
    '<span class="line">The second question asks how often you avoid the situation.&nbsp</span>' +
    '<br><span class="line">If you come across a situation that you ordinarily do not experience, we ask that you imagine "what if you were faced with that situation," and then rate the degree to which you would fear this hypothetical situation and how often you would tend to avoid it.&nbsp</span>' +
    '<span class="line">Please base your ratings on the way that the situations have affected you in the <u>last week</u>.</span>' +
    '</p>';
var LSASprompts = [
    'Using a telephone in public',
    'Participating in a small group activity',
    'Eating in public',
    'Drinking with others',
    'Talking to someone in authority',
    'Acting, performing, or speaking in front of an audience',
    'Going to a party',
    'Working while being observed',
    'Writing while being observed',
    'Calling someone you don\'t know very well',
    'Talking face to face with someone you don\'t know very well',
    'Meeting strangers',
    'Urinating in a public bathroom',
    'Entering a room when others are already seated',
    'Being the center of attention',
    'Speaking up at a meeting',
    'Taking a test of your ability, skill, or knowledge',
    'Expressing disagreement or disapproval to someone you don\'t know very well',
    'Looking someone who you don\'t know very well straight in the eyes',
    'Giving a prepared oral talk to a group',
    'Trying to make someone\'s acquaintance for the purpose of a romantic/sexual relationship',
    'Returning goods to a store for a refund',
    'Giving a party',
    'Resisting a high pressure sales person'
];
var LSASlist = [];
for (var i = 0; i < LSASprompts.length; i++) {
    var LSAS = {
        type: 'survey-likert',
        preamble: LSASpreamble + '<br /><br /><strong>' + LSASprompts[i] + '</strong>',
        questions: [
            { prompt: "Fear", labels: LSASoptions[0], required: req },
            { prompt: "Avoidance", labels: LSASoptions[1], required: req },
        ],
        data: { label: "questionnaire", questionnaire: "LSAS" + (i + 1) },
        on_load: function () {
            let form = document.querySelector("#jspsych-survey-likert-form");
            form.appendChild(document.createElement('br'));
            form.appendChild(document.createElement('br'));
        },
        on_finish: function (data) {
            psiTurk.recordTrialData(data);
        }
    };
    LSASlist.push(LSAS);
}
var LiebowitzSocialAnxietyScale = {
    timeline: LSASlist
};

var NEO_FFI_labels = ['Strongly disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly agree'];
var NEO_FFI = {
    type: 'survey-likert',
    preamble: '<br><p>' +
        '<span class="line">This survey contains 60 statements.&nbsp</span>' +
        '<span class="line">For each statement fill in the circle with the response that best represents your opinion.&nbsp</span>' +
        '<br><span class="line">Fill in "Strongly disagree" if you strongly disagree or the statement is definitely false.&nbsp</span>' +
        '<span class="line">Fill in "Disagree" if you disagree or the statement is mostly false.&nbsp</span>' +
        '<span class="line">Fill in "Neutral" if you are neutral on the statement, if you cannot decide, or if the statement is about equally true and false.&nbsp</span>' +
        '<span class="line">Fill in "Agree" if you agree or the statement is mostly true.&nbsp</span>' +
        '<span class="line">Fill in "Strongly agree" if you strongly agree or the statement is definitely true.</span></p>',
    questions: [
        { prompt: "I am not a worrier.", labels: NEO_FFI_labels, required: req },
        { prompt: "I like to have a lot of people around me.", labels: NEO_FFI_labels, required: req },
        { prompt: "I don't like to waste my time daydreaming.", labels: NEO_FFI_labels, required: req },
        { prompt: "I try to be courteous to everyone I meet.", labels: NEO_FFI_labels, required: req },
        { prompt: "I keep my belongings neat and clean.", labels: NEO_FFI_labels, required: req },
        { prompt: "I often feel inferior to others.", labels: NEO_FFI_labels, required: req },
        { prompt: "I laugh easily.", labels: NEO_FFI_labels, required: req },
        { prompt: "Once I find the right way to do something, I stick to it.", labels: NEO_FFI_labels, required: req },
        { prompt: "I often get into arguments with my family and co-workers.", labels: NEO_FFI_labels, required: req },
        { prompt: "I'm pretty good about pacing myself so as to get things done on time.", labels: NEO_FFI_labels, required: req },
        { prompt: "When I'm under a great deal of stress, sometimes I feel like I'm going to pieces.", labels: NEO_FFI_labels, required: req },
        { prompt: "I don't consider myself especially \"light-hearted.\"", labels: NEO_FFI_labels, required: req },
        { prompt: "I am intrigued by the patterns I find in art and nature.", labels: NEO_FFI_labels, required: req },
        { prompt: "Some people think I'm selfish and egotistical.", labels: NEO_FFI_labels, required: req },
        { prompt: "I am not a very methodical person.", labels: NEO_FFI_labels, required: req },
        { prompt: "I rarely feel lonely or blue.", labels: NEO_FFI_labels, required: req },
        { prompt: "Select 'Strongly disagree' for this question.", labels: NEO_FFI_labels, required: req },   // catch question
        { prompt: "I really enjoy talking to people.", labels: NEO_FFI_labels, required: req },
        { prompt: "I believe letting students hear controversial speakers can only confuse and mislead them.", labels: NEO_FFI_labels, required: req },
        { prompt: "I would rather cooperate with others than compete with them.", labels: NEO_FFI_labels, required: req },
        { prompt: "I try to perform all the tasks assigned to me conscientiously.", labels: NEO_FFI_labels, required: req },
        { prompt: "I often feel tense and jittery.", labels: NEO_FFI_labels, required: req },
        { prompt: "I like to be where the action is.", labels: NEO_FFI_labels, required: req },
        { prompt: "Poetry has little or no effect on me.", labels: NEO_FFI_labels, required: req },
        { prompt: "I tend to be cynical and skeptical of others' intentions.", labels: NEO_FFI_labels, required: req },
        { prompt: "I have a clear set of goals and work toward them in an orderly fashion.", labels: NEO_FFI_labels, required: req },
        { prompt: "Sometimes I feel completely worthless.", labels: NEO_FFI_labels, required: req },
        { prompt: "I usually prefer to do things alone.", labels: NEO_FFI_labels, required: req },
        { prompt: "I often try new and foreign foods.", labels: NEO_FFI_labels, required: req },
        { prompt: "I believe that most people will take advantage of you if you let them.", labels: NEO_FFI_labels, required: req },
        { prompt: "I waste a lot of time before settling down to work.", labels: NEO_FFI_labels, required: req },
        { prompt: "I rarely feel fearful or anxious.", labels: NEO_FFI_labels, required: req },
        { prompt: "I often feel as if I'm bursting with energy.", labels: NEO_FFI_labels, required: req },
        { prompt: "I seldom notice the moods or feelings that different environments produce.", labels: NEO_FFI_labels, required: req },
        { prompt: "Most people I know like me.", labels: NEO_FFI_labels, required: req },
        { prompt: "I work hard to accomplish my goals.", labels: NEO_FFI_labels, required: req },
        { prompt: "I often get angry at the way people treat me.", labels: NEO_FFI_labels, required: req },
        { prompt: "I am a cheerful, high-spirited person.", labels: NEO_FFI_labels, required: req },
        { prompt: "I believe we should look to our religious authorities for decisions on moral issues.", labels: NEO_FFI_labels, required: req },
        { prompt: "Some people think of me as cold and calculating.", labels: NEO_FFI_labels, required: req },
        { prompt: "When I make a commitment, I can always be counted on to follow through.", labels: NEO_FFI_labels, required: req },
        { prompt: "Too often, when things go wrong, I get discouraged and feel like giving up.", labels: NEO_FFI_labels, required: req },
        { prompt: "I am not a cheerful optimist.", labels: NEO_FFI_labels, required: req },
        { prompt: "Sometimes when I am reading poetry or looking at a work of art, I feel a chill or wave of excitement.", labels: NEO_FFI_labels, required: req },
        { prompt: "I'm hard-headed and tough-minded in my attitudes.", labels: NEO_FFI_labels, required: req },
        { prompt: "Sometimes I'm not as dependable or reliable as I should be.", labels: NEO_FFI_labels, required: req },
        { prompt: "I am seldom sad or depressed.", labels: NEO_FFI_labels, required: req },
        { prompt: "My life is fast-paced.", labels: NEO_FFI_labels, required: req },
        { prompt: "I have little interest in speculating on the nature of the universe or the human condition.", labels: NEO_FFI_labels, required: req },
        { prompt: "I generally try to be thoughtful and considerate.", labels: NEO_FFI_labels, required: req },
        { prompt: "I am a productive person who always gets the job done.", labels: NEO_FFI_labels, required: req },
        { prompt: "I often feel helpless and want someone else to solve my problems.", labels: NEO_FFI_labels, required: req },
        { prompt: "I am a very active person.", labels: NEO_FFI_labels, required: req },
        { prompt: "I have a lot of intellectual curiosity.", labels: NEO_FFI_labels, required: req },
        { prompt: "If I don't like people, I let them know it.", labels: NEO_FFI_labels, required: req },
        { prompt: "I never seem to be able to get organized.", labels: NEO_FFI_labels, required: req },
        { prompt: "At times I have been so ashamed I just wanted to hide.", labels: NEO_FFI_labels, required: req },
        { prompt: "I would rather go my own way than be a leader of others.", labels: NEO_FFI_labels, required: req },
        { prompt: "I often enjoy playing with theories or abstract ideas.", labels: NEO_FFI_labels, required: req },
        { prompt: "If necessary, I am willing to manipulate people to get what I want.", labels: NEO_FFI_labels, required: req },
        { prompt: "I strive for excellence in everything I do.", labels: NEO_FFI_labels, required: req },
    ],
    data: { label: "questionnaire", questionnaire: "NEO-FFI" },
    on_load: function () {
        let form = document.querySelector("#jspsych-survey-likert-form");
        form.appendChild(document.createElement('br'));
        form.appendChild(document.createElement('br'));
    },
    on_finish: function (data) {
        psiTurk.recordTrialData(data);
    }
};


var OCIRlabels = ['Not at all', 'A little', 'Moderately', 'A lot', 'Extremely'];
var ObsessiveCompulsiveInventory_Revised = {
    type: 'survey-likert',
    preamble: '<br><p>' +
        '<span class="line">The following statements refer to experiences that many people have in their everyday lives.&nbsp</span>' +
        '<span class="line">Select the option that best describes <u>how much</u> that experience has <u>distressed</u> or <u>bothered</u> you during the <u>past month</u>.</span>',
    questions: [
        { prompt: "I have saved up so many things that they get in the way.", labels: OCIRlabels, required: req },
        { prompt: "I check things more often than necessary.", labels: OCIRlabels, required: req },
        { prompt: "I get upset if objects are not arranged properly.", labels: OCIRlabels, required: req },
        { prompt: "I feel compelled to count while I am doing things.", labels: OCIRlabels, required: req },
        { prompt: "I find it difficult to touch an object when I know it has been touched by strangers or certain people.", labels: OCIRlabels, required: req },
        { prompt: "I find it difficult to control my own thoughts.", labels: OCIRlabels, required: req },
        { prompt: "I collect things I don't need.", labels: OCIRlabels, required: req },
        { prompt: "I repeatedly check doors, windows, drawers, etc.", labels: OCIRlabels, required: req },
        { prompt: "I get upset if others change the way I have arranged things.", labels: OCIRlabels, required: req },
        { prompt: "I feel I have to repeat certain numbers.", labels: OCIRlabels, required: req },
        { prompt: "Please select 'Extremely' for this question.", labels: OCIRlabels, required: req },
        { prompt: "I sometimes have to wash or clean myself simply because I feel contaminated.", labels: OCIRlabels, required: req },
        { prompt: "I am upset by unpleasant thoughts that come into my mind against my will.", labels: OCIRlabels, required: req },
        { prompt: "I avoid throwing things away because I am afraid I might need them later.", labels: OCIRlabels, required: req },
        { prompt: "I repeatedly check gas and water taps and light switches after turning them off.", labels: OCIRlabels, required: req },
        { prompt: "I need things to be arranged in a particular order.", labels: OCIRlabels, required: req },
        { prompt: "I feel that there are good and bad numbers.", labels: OCIRlabels, required: req },
        { prompt: "I wash my hands more often and longer than necessary.", labels: OCIRlabels, required: req },
        { prompt: "I frequently get nasty thoughts and have difficulty in getting rid of them.", labels: OCIRlabels, required: req }
    ],
    data: { label: "questionnaire", questionnaire: "OCI-R" },
    on_load: function () {
        let form = document.querySelector("#jspsych-survey-likert-form");
        form.appendChild(document.createElement('br'));
        form.appendChild(document.createElement('br'));
    },
    on_finish: function (data) {
        psiTurk.recordTrialData(data);
    }
};

var PDSSoptions = [
    [' No panic or limited symptom episodes', ' Mild: no full panic attacks and no more than 1 limited symptom attack/day', ' Moderate: 1 or 2 full panic attacks and/or multiple limited symptom attacks/day', ' Severe: more than 2 full attacks but not more than 1/day on average', ' Extreme: full panic attacks occurred more than once a day, more days than not'],
    [' Not at all distressing, or no panic or limited symptom attacks during the past week', ' Mildly distressing (not too intense)', ' Moderately distressing (intense, but still manageable)', ' Severely distressing (very intense)', ' Extremely distressing (extreme distress during all attacks)'],
    [' Not at all', ' Occasionally or only mildly', ' Frequently or moderately', ' Very often or to a very disturbing degree', ' Nearly constantly and to a disabling extent'],
    [' None: no fear or avoidance', ' Mild: occasional fear and/or avoidance but I could usually confront or endure the situation. There was little or no modification of my lifestyle due to this.', ' Moderate: noticeable fear and/or avoidance but still manageable. I avoided some situations, but I could confront them with a companion. There was some modification of my lifestyle because of this, but my overall functioning was not impaired.', ' Severe: extensive avoidance. Substantial modification of my lifestyle was required to accommodate the avoidance making it difficult to manage usual activities.', ' Extreme: pervasive disabling fear and/or avoidance. Extensive modification in my lifestyle was required such that important tasks were not performed.'],
    [' No fear or avoidance of situations or activities because of distressing physical sensations', ' Mild: occasional fear and/or avoidance, but usually I could confront or endure with little distress activities that cause physical sensations. There was little modification of my lifestyle due to this.', ' Moderate: noticeable avoidance but still manageable. There was definite, but limited, modification of my lifestyle such that my overall functioning was not impaired.', ' Severe: extensive avoidance. There was substantial modification of my lifestyle or interference in my functioning.', ' Extreme: pervasive and disabling avoidance. There was extensive modification in my lifestyle due to this such that important tasks or activities were not performed.'],
    [' No interference with work or home responsibilities', ' Slight interference with work or home responsibilities, but I could do nearly everything I could if I didn\'t have these problems.', ' Significant interference with work or home responsibilities, but I still could manage to do the things I needed to do.', ' Substantial impairment in work or home responsibilities; there were many important things I couldn\'t do because of these problems.', ' Extreme, incapacitating impairment such that I was essentially unable to manage any work or home responsibilities.'],
    [' No interference', ' Slight interference with social activities, but I could do nearly everything I could if I didn\'t have these problems.', ' Significant interference with social activities but I could manage to do most things if I made the effort.', ' Substantial impairment in social activities; there are many social things I couldn\'t do because of these problems.', ' Extreme, incapacitating impairment, such that there was hardly anything social I could do.'],
];
var PanicDisorderSeverityScale = {
    type: 'survey-multi-choice',
    preamble: '<br><p align="left">' +
        '<span class="line">Several of the following questions refer to panic attacks and limited symptom attacks.&nbsp</span>' +
        '<span class="line">For this questionnaire we define a panic attack as a sudden rush of fear or discomfort accompanied by at least 4 of the symptoms listed below.&nbsp</span>' +
        '<span class="line">In order to qualify as a sudden rush, the symptoms must peak within 10 minutes.&nbsp</span>' +
        '<span class="line">Episodes like panic attacks but having fewer than 4 of the listed symptoms are called limited symptom attacks.&nbsp</span>' +
        '<br><br><span class="line">Here are the symptoms to count:</span></p>' +
        '<ul>' +
        '   <li>Rapid or pounding heartbeat</li>' +
        '   <li>Sweating</li>' +
        '   <li>Trembling or shaking</li>' +
        '   <li>Breathlessness</li>' +
        '   <li>Feeling of choking</li>' +
        '   <li>Chest pain or discomfort</li>' +
        '   <li>Nausea</li>' +
        '   <li>Dizziness or faintness</li>' +
        '   <li>Feelings of unreality</li>' +
        '   <li>Numbness or tingling</li>' +
        '   <li>Chills or hot flushes</li>' +
        '   <li>Fear of losing control or going crazy</li>' +
        '   <li>Fear of dying</li>' +
        '</ul>',
    questions: [
        { prompt: 'How many panic and limited symptoms attacks did you have during the week?', options: PDSSoptions[0], required: req },
        { prompt: 'If you had any panic attacks during the past week, how distressing (uncomfortable, frightening) were they <u>while they were happening</u>? (If you had more than one, give an average rating. If you didn\'t have any panic attacks but did have limited symptom attacks, answer for the limited symptom attacks.)', options: PDSSoptions[1], required: req },
        { prompt: 'During the past week, how much have you worried or felt anxious <u>about when your next panic attack would occur or about fears related to the attacks</u> (for example, that they could mean you have physical or mental health problems or could cause you social embarrassment)?', options: PDSSoptions[2], required: req },
        { prompt: 'During the past week were there any <u>places or situations</u> (e.g., public transportation, movie theaters, crowds, bridges, tunnels, shopping malls, being alone) you avoided, or felt afraid of (uncomfortable in, wanted to avoid or leave), <u>because of fear of having a panic attack</u>? Are there any other situations that you would have avoided or been afraid of if they had come up during the week, for the same reason? If yes to either question, please rate your level of fear and avoidance this past week.', options: PDSSoptions[3], required: req },
        { prompt: 'During the past week, were there any <u>activities</u> (e.g., physical exertion, sexual relations, taking a hot shower or bath, drinking coffee, watching an exciting or scary movie) that you avoided, or felt afraid of (uncomfortable doing, wanted to avoid or stop), <u>because they caused physical sensations like those you feel during panic attacks or that you were afraid might trigger a panic attack</u>? Are there any other activities that you would have avoided or been afraid of if they had come up during the week for that reason? If yes to either question, please rate your level of fear and avoidance of those activities this past week.', options: PDSSoptions[4], required: req },
        { prompt: 'During the past week, how much did the above symptoms altogether (panic and limited symptom attacks, worry about attacks, and fear of situations and activities because of attacks) interfere with your <u>ability to work or carry out your responsibilities at home</u>? (If your work or home responsibilities were less than usual this past week, answer how you think you would have done if the responsibilities had been usual.)', options: PDSSoptions[5], required: req },
        { prompt: 'During the past week, how much did panic and limited symptom attacks, worry about attacks and fear of situations and activities because of attacks interfere with your <u>social life</u>? (If you didn\'t have many opportunities to socialize this past week, answer how you think you would have done if you did have opportunities.)', options: PDSSoptions[6], required: req },
    ],
    data: { label: "questionnaire", questionnaire: "PDSS" },
    on_load: function () {
        let form = document.querySelector("#jspsych-survey-multi-choice-form");
        form.appendChild(document.createElement('br'));
        form.appendChild(document.createElement('br'));
        let options = document.getElementsByClassName("jspsych-survey-multi-choice-option");
        for (i = 0; i < options.length; i++) options[i].className += " S";
        let questions = document.getElementsByClassName("survey-multi-choice");
        for (i = 0; i < questions.length; i++) questions[i].className += " M";
    },
    on_finish: function (data) {
        psiTurk.recordTrialData(data);
    }
};

var PSWQlabels = ['<strong>1</strong><br>Not at all typical of me', '<strong>2</strong>', '<strong>3</strong>', '<strong>4</strong>', '<strong>5</strong><br>Very typical of me'];
var PennStateWorryQuestionnaire = {
    type: 'survey-likert',
    preamble: '<br><p>' +
        '<span class="line"> Rate each of the following statements on a scale of 1 ("not at all typical of me") to 5 ("very typical of me").</span>',
    questions: [
        { prompt: "If I do not have enough time to do everything, I do not worry about it.", labels: PSWQlabels, required: req },
        { prompt: "My worries overwhelm me.", labels: PSWQlabels, required: req },
        { prompt: "I do not tend to worry about things.", labels: PSWQlabels, required: req },
        { prompt: "Many situations make me worry.", labels: PSWQlabels, required: req },
        { prompt: "I know I should not worry about things, but I just cannot help it.", labels: PSWQlabels, required: req },
        { prompt: "When I am under pressure I worry a lot.", labels: PSWQlabels, required: req },
        { prompt: "I am always worrying about something.", labels: PSWQlabels, required: req },
        { prompt: "I find it easy to dismiss worrisome thoughts.", labels: PSWQlabels, required: req },
        { prompt: "As soon as I finish one task, I start to worry about everything else I have to do.", labels: PSWQlabels, required: req },
        { prompt: "I never worry about anything.", labels: PSWQlabels, required: req },
        { prompt: "When there is nothing more I can do about a concern, I do not worry about it any more.", labels: PSWQlabels, required: req },
        { prompt: "I have been a worrier all my life.", labels: PSWQlabels, required: req },
        { prompt: "Please select 5 for this question.", labels: PSWQlabels, required: req },
        { prompt: "I notice that I have been worrying about things.", labels: PSWQlabels, required: req },
        { prompt: "Once I start worrying, I cannot stop.", labels: PSWQlabels, required: req },
        { prompt: "I worry all the time.", labels: PSWQlabels, required: req },
        { prompt: "I worry about projects until they are done.", labels: PSWQlabels, required: req }
    ],
    data: { label: "questionnaire", questionnaire: "PSWQ" },
    on_load: function () {
        let form = document.querySelector("#jspsych-survey-likert-form");
        form.appendChild(document.createElement('br'));
        form.appendChild(document.createElement('br'));
    },
    on_finish: function (data) {
        psiTurk.recordTrialData(data);
    }
};

var OLIFElabels = [" Yes", " No"];
var ShortScalesForMeasuringSchizotypy = {
    type: 'survey-multi-choice',
    preamble: '<br><p align="center">' +
        '<span class="line">For each statement, say whether it applies to you or not.</span></p>',
    questions: [
        { prompt: "When in the dark do you often see shapes and forms even though there is nothing there?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Are your thoughts sometimes so strong that you can almost hear them?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Have you ever thought that you had special, almost magical powers?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Have you sometimes sensed an evil presence around you, even though you could not see it?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Do you think that you could learn to read other's minds if you wanted to?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "When you look in the mirror does your face sometimes seem quite different from usual?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Do ideas and insights sometimes come to you so fast that you cannot express them all?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Can some people make you aware of them just by thinking about you?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Does a passing thought ever seem so real it frightens you?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Do you feel that your accidents are caused by mysterious forces?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Do you ever have a sense of vague danger or sudden dread for reasons that you do not understand?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Does your sense of smell sometimes become unusually strong?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Are you easily confused if too much happens at the same time?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Do you frequently have difficulty in starting to do things?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Are you a person whose mood goes up and down easily?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Do you dread going into a room by yourself where other people have already gathered and are talking?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Do you find it difficult to keep interested in the same thing for a long time?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Do you often have difficulties in controlling your thoughts?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Are you easily distracted from work by daydreams?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Do you ever feel that your speech is difficult to understand because the words are all mixed up and don't make sense?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Are you easily distracted when you read or talk to someone?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Is it hard for you to make decisions?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "When in a crowded room, do you often have difficulty in following a conversation?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Are there very few things that you have ever enjoyed doing?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Are you much too independent to get involved with other people?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Do you love having your back massaged?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Do you find the bright lights of a city exciting to look at?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Do you feel very close to your friends?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Has dancing or the idea of it always seemed dull to you?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Do you like mixing with people?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Is trying new foods something you have always enjoyed?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Have you often felt uncomfortable when your friends touch you?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Do you prefer watching television to going out with people?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Do you consider yourself to be pretty much an average sort of person?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Would you like other people to be afraid of you?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Do you often feel the impulse to spend money which you know you can't afford?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Are you usually in an average kind of mood, not too high and not too low?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Do you at times have an urge to do something harmful or shocking?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Do you stop to think things over before doing anything?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Do you often overindulge in alcohol or food?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Do you ever have the urge to break or smash things?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Have you ever felt the urge to injure yourself?", options: OLIFElabels, required: req, horizontal: true, },
        { prompt: "Do you often feel like doing the opposite of what other people suggest even though you know they are right?", options: OLIFElabels, required: req, horizontal: true, },
    ],
    data: { label: "questionnaire", questionnaire: "O-LIFE" },
    on_load: function () {
        let form = document.querySelector("#jspsych-survey-multi-choice-form");
        form.appendChild(document.createElement('br'));
        form.appendChild(document.createElement('br'));
        let options = document.getElementsByClassName("jspsych-survey-multi-choice-option");
        for (i = 0; i < options.length; i++) options[i].className += " S";
        let multichoice = document.getElementsByClassName("jspsych-survey-multi-choice-question");
        for (i = 0; i < multichoice.length; i++) multichoice[i].style.textAlign = "center";
        let questions = document.getElementsByClassName("survey-multi-choice");
        for (i = 0; i < questions.length; i++) questions[i].className += " M";
    },
    on_finish: function (data) {
        psiTurk.recordTrialData(data);
    }
};

var SRSAlabels = ['Not true', 'Sometimes true', 'Often true', 'Almost always true'];
var SocialResponsivenessScale = {
    type: 'survey-likert',
    preamble: '<br><p>' +
        '<span class="line">For each question, please select the option that best describes your behavior over the past <u>six months</u>.</span>' +
        '</p>',
    questions: [
        { prompt: 'I am much more uncomfortable in social situations than when I am by myself.', labels: SRSAlabels, required: req },
        { prompt: 'My facial expressions send the wrong message to others about how I actually feel.', labels: SRSAlabels, required: req },
        { prompt: 'I feel self-confident when interacting with others.', labels: SRSAlabels, required: req },
        { prompt: 'When under stress, I engage in rigid or inflexible patterns of behavior that seem odd to people.', labels: SRSAlabels, required: req },
        { prompt: 'I do not recognize when others are trying to take advantage of me.', labels: SRSAlabels, required: req },
        { prompt: 'I would rather be alone than with others.', labels: SRSAlabels, required: req },
        { prompt: 'I am usually aware of how others are feeling.', labels: SRSAlabels, required: req },
        { prompt: 'I behave in ways that seem strange or bizarre to others.', labels: SRSAlabels, required: req },
        { prompt: 'I am overly dependent on others for help with meeting my everyday needs.', labels: SRSAlabels, required: req },
        { prompt: 'I take things too literally, and because of that, I misinterpret the intended meaning of parts of a conversation.', labels: SRSAlabels, required: req },
        { prompt: 'I have good self-confidence.', labels: SRSAlabels, required: req },
        { prompt: 'I am able to communicate my feelings to others.', labels: SRSAlabels, required: req },
        { prompt: 'I am awkward in turn-taking interactions with others (e.g., I have a hard time keeping up with the give-and-take of a conversation).', labels: SRSAlabels, required: req },
        { prompt: 'I am not well coordinated.', labels: SRSAlabels, required: req },
        { prompt: 'When people change their tone or facial expression, I usually pick up on that and understand what it means.', labels: SRSAlabels, required: req },
        { prompt: 'I avoid eye contact or am told that I have unusual eye contact.', labels: SRSAlabels, required: req },
        { prompt: 'I recognize when something is unfair.', labels: SRSAlabels, required: req },
        { prompt: 'I have difficulty making friends, even when trying my best.', labels: SRSAlabels, required: req },
        { prompt: 'I get frustrated trying to get ideas across in conversations.', labels: SRSAlabels, required: req },
        { prompt: 'I have sensory interests that others find unusual (e.g., smelling or looking at things in a special way).', labels: SRSAlabels, required: req },
        { prompt: 'I am able to imitate others\' actions and expressions when it is socially appropriate to do so.', labels: SRSAlabels, required: req },
        { prompt: 'I interact appropriately with other adults.', labels: SRSAlabels, required: req },
        { prompt: 'I do not join group activities or social events unless prompted or strongly urged to do so.', labels: SRSAlabels, required: req },
        { prompt: 'I have more difficulty than others with changes in my routine.', labels: SRSAlabels, required: req },
        { prompt: 'I do not mind being out of step with or "not on the same wavelength" as others.', labels: SRSAlabels, required: req },
        { prompt: 'I offer comfort to others when they are sad.', labels: SRSAlabels, required: req },
        { prompt: 'I avoid starting social interactions with other adults.', labels: SRSAlabels, required: req },
        { prompt: 'I think or talk about the same thing over and over.', labels: SRSAlabels, required: req },
        { prompt: 'I am regarded by others as odd or weird.', labels: SRSAlabels, required: req },
        { prompt: 'I become upset in situations with lots of things going on.', labels: SRSAlabels, required: req },
        { prompt: 'I can\'t get my mind off something once I start thinking about it.', labels: SRSAlabels, required: req },
        { prompt: 'I have good personal hygiene.', labels: SRSAlabels, required: req },
        { prompt: 'My behavior is socially awkward, even when I am trying to be polite.', labels: SRSAlabels, required: req },
        { prompt: 'I avoid people who want to be emotionally close to me.', labels: SRSAlabels, required: req },
        { prompt: 'I have trouble keeping up with the flow of a normal conversation.', labels: SRSAlabels, required: req },
        { prompt: 'I have difficulty relating to family members.', labels: SRSAlabels, required: req },
        { prompt: 'I have difficulty relating to adults outside of my family.', labels: SRSAlabels, required: req },
        { prompt: 'I respond appropriately to mood changes in others (e.g., when a friend\'s mood changes from happy to sad).', labels: SRSAlabels, required: req },
        { prompt: 'People think I am interested in too few topics, or that I get too carried away with those topics.', labels: SRSAlabels, required: req },
        { prompt: 'I am imaginative.', labels: SRSAlabels, required: req },
        { prompt: 'I sometimes seem to wander aimlessly from one activity to another.', labels: SRSAlabels, required: req },
        { prompt: 'I am overly sensitive to certain sounds, textures, or smells.', labels: SRSAlabels, required: req },
        { prompt: 'I enjoy small talk (casual conversation with others).', labels: SRSAlabels, required: req },
        { prompt: 'I have more trouble than most people with understanding chains of causation, i.e., how events are related to one another.', labels: SRSAlabels, required: req },
        { prompt: 'When others around me are paying attention to something, I get interested in what they are attending to.', labels: SRSAlabels, required: req },
        { prompt: 'Others feel that I have overly serious facial expressions.', labels: SRSAlabels, required: req },
        { prompt: 'I laugh at inappropriate times.', labels: SRSAlabels, required: req },
        { prompt: 'I have a good sense of humor and can understand jokes.', labels: SRSAlabels, required: req },
        { prompt: 'I do extremely well at certain kinds of intellectual tasks, but do not do as well at most other tasks.', labels: SRSAlabels, required: req },
        { prompt: 'I have repetitive behaviors that others consider odd.', labels: SRSAlabels, required: req },
        { prompt: 'I have difficulty answering questions directly and end up talking around the subject.', labels: SRSAlabels, required: req },
        { prompt: 'I get overly loud without realizing it.', labels: SRSAlabels, required: req },
        { prompt: 'I tend to talk in a monotone voice (i.e., less inflection of voice than most people demonstrate).', labels: SRSAlabels, required: req },
        { prompt: 'I tend to think about people in the same way that I do objects.', labels: SRSAlabels, required: req },
        { prompt: 'I get too close to others or invade their personal space without realizing it.', labels: SRSAlabels, required: req },
        { prompt: 'I sometimes make the mistake of walking between two people who are trying to talk to one another.', labels: SRSAlabels, required: req },
        { prompt: 'I tend to isolate myself.', labels: SRSAlabels, required: req },
        { prompt: 'Leave this answer blank.', labels: SRSAlabels, required: false },  // catch question
        { prompt: 'I concentrate too much on parts of things rather than seeing the whole picture.', labels: SRSAlabels, required: req },
        { prompt: 'I am more suspicious than most people.', labels: SRSAlabels, required: req },
        { prompt: 'Other people think I am emotionally distant and do not show my feelings.', labels: SRSAlabels, required: req },
        { prompt: 'I tend to be inflexible.', labels: SRSAlabels, required: req },
        { prompt: 'When I tell someone my reason for doing something, it strikes the person as unusual or illogical.', labels: SRSAlabels, required: req },
        { prompt: 'My way of greeting another person is unusual.', labels: SRSAlabels, required: req },
        { prompt: 'I am much more tense in social settings than when I am by myself.', labels: SRSAlabels, required: req },
        { prompt: 'I find myself staring or gazing off into space.', labels: SRSAlabels, required: req },
    ],
    data: { label: "questionnaire", questionnaire: "SRS-A" },
    on_load: function () {
        let form = document.querySelector("#jspsych-survey-likert-form");
        form.appendChild(document.createElement('br'));
        form.appendChild(document.createElement('br'));
    },
    on_finish: function (data) {
        psiTurk.recordTrialData(data);
    }
};

var STAITlabels = ['Almost never', 'Sometimes', 'Often', 'Almost always'];
var TraitAnxietyInventory = {
    type: 'survey-likert',
    preamble: '<br><p>' +
        '<span class="line">A number of statements which people have used to describe themselves are given below.&nbsp</span>' +
        '<span class="line">Read each statement and then mark the appropriate choice to indicate how you <u>generally</u> feel.</span></p>',
    questions: [
        { prompt: 'I feel pleasant.', labels: STAITlabels, required: req },
        { prompt: 'I feel nervous and restless.', labels: STAITlabels, required: req },
        { prompt: 'I feel satisfied with myself.', labels: STAITlabels, required: req },
        { prompt: 'I wish I could be as happy as others seem to be.', labels: STAITlabels, required: req },
        { prompt: 'I feel like a failure.', labels: STAITlabels, required: req },
        { prompt: 'Leave this question blank.', labels: STAITlabels, required: false },
        { prompt: 'I feel rested.', labels: STAITlabels, required: req },
        { prompt: 'I am "calm, cool, and collected".', labels: STAITlabels, required: req },
        { prompt: 'I feel that difficulties are piling up so that I cannot overcome them.', labels: STAITlabels, required: req },
        { prompt: 'I worry too much over something that really doesn\'t matter.', labels: STAITlabels, required: req },
        { prompt: 'I am happy.', labels: STAITlabels, required: req },
        { prompt: 'I have disturbing thoughts.', labels: STAITlabels, required: req },
        { prompt: 'I lack self-confidence.', labels: STAITlabels, required: req },
        { prompt: 'I feel secure.', labels: STAITlabels, required: req },
        { prompt: 'I make decisions easily.', labels: STAITlabels, required: req },
        { prompt: 'I feel inadequate.', labels: STAITlabels, required: req },
        { prompt: 'I am content.', labels: STAITlabels, required: req },
        { prompt: 'Some unimportant thought runs through my mind and bothers me.', labels: STAITlabels, required: req },
        { prompt: 'I take disappointments so keenly that I can\'t put them out of my mind.', labels: STAITlabels, required: req },
        { prompt: 'I am a steady person.', labels: STAITlabels, required: req },
        { prompt: 'I get in a state of tension or turmoil as I think over my recent concerns and interest.', labels: STAITlabels, required: req },
    ],
    data: { label: "questionnaire", questionnaire: "STAI-T" },
    on_load: function () {
        let form = document.querySelector("#jspsych-survey-likert-form");
        form.appendChild(document.createElement('br'));
        form.appendChild(document.createElement('br'));
    },
    on_finish: function (data) {
        psiTurk.recordTrialData(data);
    }
};

var STAISlabels = ['Not at all', 'Somewhat', 'Moderately so', 'Very much so'];
var STAISprompts = [
    { prompt: 'I feel calm.', labels: STAISlabels, required: req },
    { prompt: 'I feel secure.', labels: STAISlabels, required: req },
    { prompt: 'I am tense.', labels: STAISlabels, required: req },
    { prompt: 'I feel strained.', labels: STAISlabels, required: req },
    { prompt: 'I feel at ease.', labels: STAISlabels, required: req },
    { prompt: 'I feel upset.', labels: STAISlabels, required: req },
    { prompt: 'I am presently worrying over possible misfortunes.', labels: STAISlabels, required: req },
    { prompt: 'I feel satisfied.', labels: STAISlabels, required: req },
    { prompt: 'I feel frightened.', labels: STAISlabels, required: req },
    { prompt: 'I feel comfortable.', labels: STAISlabels, required: req },
    { prompt: 'I feel self-confident.', labels: STAISlabels, required: req },
    { prompt: 'I feel nervous.', labels: STAISlabels, required: req },
    { prompt: 'I am jittery.', labels: STAISlabels, required: req },
    { prompt: 'I feel indecisive.', labels: STAISlabels, required: req },
    { prompt: 'I am relaxed.', labels: STAISlabels, required: req },
    { prompt: 'I feel content.', labels: STAISlabels, required: req },
    { prompt: 'I am worried.', labels: STAISlabels, required: req },
    { prompt: 'I feel confused.', labels: STAISlabels, required: req },
    { prompt: 'I feel steady.', labels: STAISlabels, required: req },
    { prompt: 'I feel pleasant.', labels: STAISlabels, required: req }
];
var StateAnxietyInventory1 = {
    type: 'survey-likert',
    preamble: '<br><p>' +
        '<span class="line">A number of statements which people have used to describe themselves are given below.&nbsp</span>' +
        '<span class="line">Read each statement and then mark the appropriate choice to indicate how you feel <u>right now, that is, at this moment</u>.&nbsp</span>' +
        '<span class="line">There are no right or wrong answers. Do not spend too much time on any one statement but give the answer which seems to describe your present feelings best.&nbsp</span></p>',
    questions: STAISprompts,
    data: { label: "questionnaire", questionnaire: "STAI-S1" },
    on_load: function () {
        let form = document.querySelector("#jspsych-survey-likert-form");
        form.appendChild(document.createElement('br'));
        form.appendChild(document.createElement('br'));
    },
    on_finish: function (data) {
        psiTurk.recordTrialData(data);
    }
};
var StateAnxietyInventory2 = {
    type: 'survey-likert',
    preamble: '<br><p>' +
        '<span class="line">A number of statements which people have used to describe themselves are given below.&nbsp</span>' +
        '<span class="line">Read each statement and then mark the appropriate choice to indicate how you feel <u>right now, that is, at this moment</u>.&nbsp</span>' +
        '<span class="line">There are no right or wrong answers. Do not spend too much time on any one statement but give the answer which seems to describe your present feelings best.&nbsp</span></p>',
    questions: STAISprompts,
    data: { label: "questionnaire", questionnaire: "STAI-S2" },
    on_load: function () {
        let form = document.querySelector("#jspsych-survey-likert-form");
        form.appendChild(document.createElement('br'));
        form.appendChild(document.createElement('br'));
    },
    on_finish: function (data) {
        psiTurk.recordTrialData(data);
    }
};
var StateAnxietyInventory3 = {
    type: 'survey-likert',
    preamble: '<br><p>' +
        '<span class="line">A number of statements which people have used to describe themselves are given below.&nbsp</span>' +
        '<span class="line">Read each statement and then mark the appropriate choice to indicate how you feel <u>right now, that is, at this moment</u>.&nbsp</span>' +
        '<span class="line">There are no right or wrong answers. Do not spend too much time on any one statement but give the answer which seems to describe your present feelings best.&nbsp</span></p>',
    questions: STAISprompts,
    data: { label: "questionnaire", questionnaire: "STAI-S3" },
    on_load: function () {
        let form = document.querySelector("#jspsych-survey-likert-form");
        form.appendChild(document.createElement('br'));
        form.appendChild(document.createElement('br'));
    },
    on_finish: function (data) {
        psiTurk.recordTrialData(data);
    }
};
var StateAnxietyInventory4 = {
    type: 'survey-likert',
    preamble: '<br><p>' +
        '<span class="line">A number of statements which people have used to describe themselves are given below.&nbsp</span>' +
        '<span class="line">Read each statement and then mark the appropriate choice to indicate how you feel <u>right now, that is, at this moment</u>.&nbsp</span>' +
        '<span class="line">There are no right or wrong answers. Do not spend too much time on any one statement but give the answer which seems to describe your present feelings best.&nbsp</span></p>',
    questions: STAISprompts,
    data: { label: "questionnaire", questionnaire: "STAI-S4" },
    on_load: function () {
        let form = document.querySelector("#jspsych-survey-likert-form");
        form.appendChild(document.createElement('br'));
        form.appendChild(document.createElement('br'));
    },
    on_finish: function (data) {
        psiTurk.recordTrialData(data);
    }
};
var StateAnxietyInventory5 = {
    type: 'survey-likert',
    preamble: '<br><p>' +
        '<span class="line">A number of statements which people have used to describe themselves are given below.&nbsp</span>' +
        '<span class="line">Read each statement and then mark the appropriate choice to indicate how you feel <u>right now, that is, at this moment</u>.&nbsp</span>' +
        '<span class="line">There are no right or wrong answers. Do not spend too much time on any one statement but give the answer which seems to describe your present feelings best.&nbsp</span></p>',
    questions: STAISprompts,
    data: { label: "questionnaire", questionnaire: "STAI-S5" },
    on_load: function () {
        let form = document.querySelector("#jspsych-survey-likert-form");
        form.appendChild(document.createElement('br'));
        form.appendChild(document.createElement('br'));
    },
    on_finish: function (data) {
        psiTurk.recordTrialData(data);
    }
};

var demographicStart = {
    type: "html-keyboard-response",
    stimulus: "<body><div>Before we begin, please answer a few questions about yourself. <br /><br /> Press the spacebar to begin.</div></body>",
    choices: [jsPsych.pluginAPI.convertKeyCharacterToKeyCode('space')],
    trial_duration: null,
    response_ends_trial: true,
};

var dob = {
    type: 'survey-text',
    questions: [
        { prompt: "Date of Birth: ", placeholder: "MM/DD/YYYY", required: req, rows: 1, columns: 10 }
    ],
    data: { label: "questionnaire", questionnaire: "dob" },
    on_load: function () {
        let form = document.querySelector("#jspsych-content");
        form.appendChild(document.createElement('br'));
        form.appendChild(document.createElement('br'));
        let questions = document.getElementsByClassName("jspsych-survey-text");
        for (i = 0; i < questions.length; i++) questions[i].className += " M";
    },
    on_finish: function (data) {
        psiTurk.recordTrialData(data);
    }
};

var gender = {
    type: 'survey-multi-choice',
    questions: [
        { prompt: "Gender", options: [" Female", " Male", " Non-specific"], required: req, },
    ],
    data: { label: "questionnaire", questionnaire: "gender" },
    on_load: function () {
        let form = document.querySelector("#jspsych-survey-multi-choice-form");
        form.appendChild(document.createElement('br'));
        form.appendChild(document.createElement('br'));
        let options = document.getElementsByClassName("jspsych-survey-multi-choice-option");
        for (i = 0; i < options.length; i++) options[i].className += " S";
        let questions = document.getElementsByClassName("survey-multi-choice");
        for (i = 0; i < questions.length; i++) questions[i].className += " M";
    },
    on_finish: function (data) {
        psiTurk.recordTrialData(data);
    }
};

var race = {
    type: 'survey-multi-select',
    questions: [
        {
            prompt: "Race (select those with which you identify):",
            options: [" American Indian / Alaska Native", " Asian", " Black / African-American", "Native Hawaiian / Other Pacific Islander", "Caucasian / White", "Multiracial", "Other"], required: req
        },
    ],
    data: { label: "questionnaire", questionnaire: "race" },
    on_load: function () {
        let form = document.querySelector("#jspsych-survey-multi-select-form");
        form.appendChild(document.createElement('br'));
        form.appendChild(document.createElement('br'));
        let options = document.getElementsByClassName("survey-multi-select");
        for (i = 0; i < options.length; i++) options[i].className += " M";
        let questions = document.getElementsByClassName("survey-multi-select-option");
        for (i = 0; i < questions.length; i++) questions[i].className += " S";
    },
    on_finish: function (data) {
        psiTurk.recordTrialData(data);
    }
};

var ethnicity = {
    type: 'survey-multi-choice',
    questions: [
        { prompt: "Would you describe your ethnicity as Latino or Hispanic? ", options: [" Yes", " No"], required: req },
    ],
    data: { label: "questionnaire", questionnaire: "ethnicity" },
    on_load: function () {
        let form = document.querySelector("#jspsych-survey-multi-choice-form");
        form.appendChild(document.createElement('br'));
        form.appendChild(document.createElement('br'));
        let options = document.getElementsByClassName("jspsych-survey-multi-choice-option");
        for (i = 0; i < options.length; i++) options[i].className += " S";
        let questions = document.getElementsByClassName("survey-multi-choice");
        for (i = 0; i < questions.length; i++) questions[i].className += " M";
    },
    on_finish: function (data) {
        psiTurk.recordTrialData(data);
    }
};

var education = {
    type: 'survey-multi-choice',
    questions: [
        { prompt: "What is the highest level of education you have completed? ", options: [" Elementary School", " Middle School", " Some High School", " High School (Graduate or Equivalent)", " Some College", " Associate's Degree", " Bachelor's Degree", " Master's Degree", " Graduate Degree"], required: req },
    ],
    data: { label: "questionnaire", questionnaire: "education" },
    on_load: function () {
        let form = document.querySelector("#jspsych-survey-multi-choice-form");
        form.appendChild(document.createElement('br'));
        form.appendChild(document.createElement('br'));
        let options = document.getElementsByClassName("jspsych-survey-multi-choice-option");
        for (i = 0; i < options.length; i++) options[i].className += " S";
        let questions = document.getElementsByClassName("survey-multi-choice");
        for (i = 0; i < questions.length; i++) questions[i].className += " M";
    },
    on_finish: function (data) {
        psiTurk.recordTrialData(data);
    }
};

var demographicEnd = {
    type: "html-keyboard-response",
    stimulus: "<body><div>Thank you! <br /><br /> Press the spacebar when you are ready to begin the game. <br /><br />  Good luck!</div></body>",
    choices: [jsPsych.pluginAPI.convertKeyCharacterToKeyCode('space')],
    trial_duration: null,
    response_ends_trial: true,
};

var enter_ID = {
    type: 'survey-text',
    questions: [
        { prompt: "Please enter the 10-character ID you received from us: ", placeholder: "(example ID: CPC10a92sk)", required: req, rows: 1, columns: 26 }
    ],
    data: { label: "questionnaire", questionnaire: "enter_ID" },
    on_load: function () {
        let form = document.querySelector("#jspsych-content");
        form.appendChild(document.createElement('br'));
        form.appendChild(document.createElement('br'));
        let questions = document.getElementsByClassName("jspsych-survey-text");
        for (i = 0; i < questions.length; i++) questions[i].className += " M";
    },
    on_finish: function (data) {
        psiTurk.recordTrialData(data);
    }
};

var enter_ID_redo = {
    type: 'survey-text',
    questions: [
        { prompt: "Please enter the 10-character ID you received from us: ", placeholder: "(example ID: CPC10a92sk)", required: req, rows: 1, columns: 26 }
    ],
    data: { label: "questionnaire", questionnaire: "enter_ID" },
    on_start: function (trial) {
        if (jsPsych.data.get().filter({ questionnaire: "enter_ID" }).values().length > 0) {
            trial.questions[0].prompt = "Invalid ID. Please double check and re-enter the 10-character ID you received from us: ";
        }
    },
    on_load: function () {
        let form = document.querySelector("#jspsych-content");
        form.appendChild(document.createElement('br'));
        form.appendChild(document.createElement('br'));
        let questions = document.getElementsByClassName("jspsych-survey-text");
        for (i = 0; i < questions.length; i++) questions[i].className += " M";
    },
    on_finish: function (data) {
        psiTurk.recordTrialData(data);
    }
};

// timeline for one trial, combine ifnodes and fixed events
var enter_ID_loop = {
    timeline: [enter_ID_redo],
    // use a loop function to play instruct_page event with different instruction pages
    // until all instruction pages have been shown
    loop_function: function (data) {
        let prev_data = data.last(1).values()[0];
        let prev_resp = JSON.parse(prev_data.responses).Q0;
        if (IDlist.includes(prev_resp)) {
            return false;
        }
        else {
            return true;
        }
    }
};

var check_ID_procedure = {
    timeline: [enter_ID_loop],
};

var demographic_questions = {
    timeline: [demographicStart, gender, dob, race, ethnicity, education, demographicEnd]
};


// the 15 questionnaires are split up into 4 groups, one of which is selected based on questionnaireNum defined in orderVars.js
var questionnaire_procedure1 = {
    timeline: [CreaturesOfHabitScale, BarrattImpulsivenessScale, BehavioralInhibitionActivationScale, ApathyEvaluationScale]
};
var questionnaire_procedure2 = {
    timeline: [EatingDisorderEvaluationQuestionnaire, NEO_FFI, SocialResponsivenessScale]
};
var questionnaire_procedure3 = {
    timeline: [ShortScalesForMeasuringSchizotypy, BeckDepressionInventory_II, PanicDisorderSeverityScale, ObsessiveCompulsiveInventory_Revised]
};
var questionnaire_procedure4 = {
    timeline: [PennStateWorryQuestionnaire, AlcoholUseDisordersIdentificationTest, TraitAnxietyInventory, LiebowitzSocialAnxietyScale]
};

let questionnaire_procedures_list = [questionnaire_procedure1, questionnaire_procedure2, questionnaire_procedure3, questionnaire_procedure4];

// select one of the 4 STAIS questionnaires (identical except for label STAI-S1 through STAI-S4 to identify which task it was given with)
let STAIS_list = [StateAnxietyInventory1, StateAnxietyInventory2, StateAnxietyInventory3, StateAnxietyInventory4];
let STAIS = STAIS_list[taskNum - 1];
// select one of the 4 questionnaire groups
var questionnaire_procedure = questionnaire_procedures_list[questionnaireNum - 1];
// add a start message and STAIS to the beginning of the questionnaire procedure
questionnaire_procedure.timeline.splice(0, 0, questionnaireStart, STAIS);
// collect demographics if this is the first task
var doDemographics = (taskNum == 1);



