// ****************************************************************
//                           PARAMETERS:
// ---------------------------------------------------------------

window.settings = {
    task_version: 'DTH_V2.0',
    debug_mode: false,
    turn_on_debug_mode_if_not_on_prolific: true,
    turn_on_debug_mode_if_relevant: function () {
        if (window.location.search.indexOf('PROLIFIC_PID') < 0 && this.turn_on_debug_mode_if_not_on_prolific) {
            this.debug_mode = true; // go to debug mode (to save data separaetly from prolific data)
        }
    },
    minimum_screen_ratio: 1.32, // (i.e., window.innerWidth / window.innerHeight)
    is_group_assignment_predetermined: true,
    group_if_predetermined: 'more_extensive', // 'short' or 'extensive' or 'more_extensive'
    // general task parameters
    db: {
        main_collection: 'tasks',
        main_doc: 'DTH',
        subjectsDataCollectionName: function () { return settings.debug_mode ? 'testing' : 'subjects' },
        quickSummaryDocName: 'A_quickSummary',
    },
    general: {
        // Group variables: 
        // ----------------
        blockAssignment_by_group: {
            short: {
                blockTypesArray: ['gambles_only', 'SRO_only', 'SRO_only', 'dual', 'gambles_only', 'dual', 'dual', 'dual', 'dual'],
                // Other non-used options:
                // blockTypesArray: ['gambles_only', 'SRO_only', 'dual', 'gambles_only', 'SRO_only', 'dual', 'dual', 'dual', 'dual'],
                // blockTypesArray: ['SRO_only', 'gambles_only', 'dual', 'SRO_only', 'gambles_only', 'dual', 'dual', 'dual', 'dual'],
                devaluation_blocks: [8], // takes place before the indicted block block
                independentConsumptionTest_blocks: [2], // besdies those held after manipulations/devaluation. // // takes place at the end of the indictaed block
                hidden_outcome_blocks: [7, 8], // 2nd, before and after devaluation
                // hidden_outcome_blocks: [2, 5, 6], // 2nd, before and after devaluation
            },
            extensive: {
                blockTypesArray: ['gambles_only', 'SRO_only', 'SRO_only', 'dual', 'gambles_only', 'dual', 'dual', 'dual', 'dual',
                    'dual', 'dual', 'dual', 'dual'],
                devaluation_blocks: [12], // takes place before the indicted block block
                independentConsumptionTest_blocks: [2], // besdies those held after manipulations/devaluation. // // takes place at the end of the indictaed block
                hidden_outcome_blocks: [11, 12], // 2nd, before and after devaluation
            },
            more_extensive: {
                blockTypesArray: ['gambles_only', 'SRO_only', 'SRO_only', 'dual', 'gambles_only', 'dual', 'dual', 'dual', 'dual',
                    'dual', 'dual', 'dual', 'dual',
                    'dual', 'dual', 'dual', 'dual'],
                devaluation_blocks: [16], // takes place before the indicted block block
                independentConsumptionTest_blocks: [2], // besdies those held after manipulations/devaluation. // // takes place at the end of the indictaed block
                hidden_outcome_blocks: [15, 16], // 2nd, before and after devaluation
            },
        },
        // Other variables:
        // ------------------
        n_total_blocks: function (group) { return this.blockAssignment_by_group[group].blockTypesArray.length },
        fixation_duration: 500,
    },
    // SRO task parameters (based on runTask.js)
    SRO_task: {
        possibleRewardSequences: ['jlk', 'ljk'],
        nonRewardingSequences: ['kjl'],
        // possibleSequences: ['jlk', 'ljk', 'kjl'],
        key_tool_cover_mapping: {
            'j': { 'tool': 'shovel', 'cover': 'dirt' },
            'k': { 'tool': 'saw', 'cover': 'wood' },
            'l': { 'tool': 'jack_hammer', 'cover': 'rock' }
        },
        action_cost: 1,
        trial_duration: 3200,
        timeFromEndToStopBeingReactive: 200,
        minOutcomePresentatinoTime: 0,
        costAnimDuration: 1000,
        planets: ['blue', 'red', 'yellow'],
        planet_reward_info: {
            planet_blue: { rewardType: 'blue', probability: 1 / 2 },
            planet_red: { rewardType: 'red', probability: 1 / 2 },
            planet_yellow: { rewardType: 'rock', probability: 0 },
        },
        rewardWorth: 20,
        n_stimuli: function () { return this.planets.length },
        stim_repetition_per_block_in_dual: 11,
        stim_repetition_per_block_in_SRO_only: 7,
        n_SRO_trials_per_block_in_dual: function () { return this.n_stimuli() * this.stim_repetition_per_block_in_dual },
        n_SRO_trials_per_block_in_SRO_only: function () { return this.n_stimuli() * this.stim_repetition_per_block_in_SRO_only },
        maxDollarsInSRO_task: 4, // max reward in dollars for the sro_task
    },
    // gambles parameters:
    gambles: {
        // general gamble parameters:
        possibleResponseKeys: ['a', 's'],
        gambles_in_dual_presentation_duration: 1800, //3000,
        gambles_in_dual_choice_duration: 1000,//3000,
        gambles_in_single_duration: function () {
            return this.gambles_in_dual_presentation_duration + this.gambles_in_dual_choice_duration + settings.SRO_task.trial_duration
        },
        arrows_latency: 0,
        time_from_choice_to_finish: 500,
        noRespMsgDuration: 1500,
        // only gambles blocks:
        trials_per_only_gamble_block: 11,
        //gambles_options:
        winMin: 1,
        WinMax: 7,
        winStep: 1,
        probMin: 0.05,
        probMax: 1,
        probStep: 0.05,
        // cutoffs for the gambles:
        difficulty_by_EV_ratio: {
            hard: [1, 1.42],
            medium: [1.42, 2.34],
            easy: [2.34, Infinity],
        },
        gambleType_trial_propotion: {
            hard: 9 / 33,
            medium: 9 / 33,
            easy: 9 / 33,
            sanityCheck: 3 / 33,
            EV_ratio_1: 3 / 33, // Make sure there enough gambles [at app.js - variable gambles]!!!
        }
    },

    consumptionTest: {
        // includeRocks: true,
        stim_types: ['blue_gem', 'red_gem', 'ice_object', 'rock'],
        action_cost: 10,
        costAnimDuration: 1000,
        duration: 12, // in seconds
        openningAnimTime: 1500, // in ms
        element_disappearing_time: 150, // in ms
        nStim: 40, // needs to be an even number here
        outcomeImageHeightWidthRatio: 1, // when 1, the width will be like the calculated height
        stimSizeProportionOfScreen: 0.0833, // will determine the size (width and height of the stimuli); 0.10 * 5/6 = 0.0833 (because i made the image smaller by this 1/6 which makes it appear biggier in 1/6)
        textSizeProportionOfScreenWidth: 0.15,
        ProportionOfScreenWidthToPlaceCounter: 0.9,
        ProportionOfScreenHeightToPlaceCounter: 0.05,
        counterTextColor: [0, 0, 255], // can be one value for gray, 3 for RGB, 4 to include alpha
        finishMessageTextColor: [0, 0, 255], // can be one value for gray, 3 for RGB, 4 to include alpha
        finishMessage: "Goodbye",
        rewardPerCoinStash: () => app_settings.rewards.rewardConstantSum, // for the winnings calculation at the end
        iceRewardProb: 1 / 3,
    },

    text: {
        createConfirmationCode: function () {
            var characters = [...'bcdfghjkmnpqrstvwxyz']; // I left only small letters and removed AEIOU letters to prevent word formation.
            return characters.sampleWithoutReplacement() + characters.sampleWithoutReplacement() + characters.sampleWithoutReplacement()
        }
    },

    paths: {
        assetDir: "static/images/assets/",
        instructionsDir: "static/images/assets/instructions/",
    },

    images: {
        galaxies_symbol: "galaxies_symbol.png",
        planets_symbol: "planets_symbol.png",
        galaxies_and_planets_symbols: "galaxies_and_planets_symbols.png",

        space: "space.png",
        planet_red: "planet_red.png",
        planet_blue: "planet_blue.png",
        planet_yellow: "planet_yellow.png",
        ground_hole: "ground_hole.png",

        cover_wood: "cover_wood.png",
        cover_rock: "cover_rock.png",
        cover_dirt: "cover_dirt.png",

        tool_saw: "tool_saw.png",
        tool_jack_hammer: "tool_jack_hammer.png",
        tool_shovel: "tool_shovel.png",

        outcome_red: "outcome_red.png",
        outcome_blue: "outcome_blue.png",
        outcome_no_win: "outcome_no_win.png",
        outcome_ice: "outcome_ice.png",

        CT_outcome_red: "CT_outcome_red.png",
        CT_outcome_blue: "CT_outcome_blue.png",
        CT_outcome_no_win: "CT_outcome_no_win.png",
        CT_outcome_ice: "CT_outcome_ice.png",

        astronaut_red: "astronaut_red.png",
        astronaut_blue: "astronaut_blue.png",
        spaceship_red: "spaceship_red_no_fire.png",
        spaceship_red_fire: "spaceship_red_fire.png",
        spaceship_blue: "spaceship_blue_no_fire.png",
        spaceship_blue_fire: "spaceship_blue_fire.png",

        gold: "gold.png",
        galaxy: "galaxy.png",
        gamble_frame: "gamble_frame.png",
        arrow_left: "arrow_left.png",
        arrow_right: "arrow_right.png",
        flying_spaceship: "spaceship_flying.png",
        money_bag: "money_bag.png",

        meteor_shower: "meteor_shower.png",
        meteor_shower_w_bg: "meteor_shower_with_bg.png",
        task_end: "task_end.png",
    },
    createImagesPaths: function () {
        return Object.values(this.images).map(x => this.paths.assetDir + x)
    },
    createImageVariables: function () {
        for (var key in this.images) {
            window[key] = this.paths.assetDir + this.images[key];
        }
    },

    // INSTRUCTIONS & DEMO & QUIZ:
    // ---------------------------
    n_instruction_pages: 14,
    integratedDemoTimeLineVariables: {
        6: [ // see how it works
            // 1: [ // see how it works
            { planet: 'planet_red', possibleRewardType: 'red', rewardProb: 1, isHiddenOutcome: false },
            { planet: 'planet_blue', possibleRewardType: 'blue', rewardProb: 1, isHiddenOutcome: false },
            { planet: 'planet_yellow', possibleRewardType: 'rock', rewardProb: 0, isHiddenOutcome: false },
            { planet: 'planet_red', possibleRewardType: 'red', rewardProb: 0, isHiddenOutcome: false },
            { planet: 'planet_blue', possibleRewardType: 'blue', rewardProb: 0, isHiddenOutcome: false },
            { planet: 'planet_yellow', possibleRewardType: 'rock', rewardProb: 0, isHiddenOutcome: false },
        ],
        // 15: [ // now trials with time limit (as would be in the real game)
        //     { planet: 'planet_red', possibleRewardType: 'red', rewardProb: 1, isHiddenOutcome: false },
        //     { planet: 'planet_blue', possibleRewardType: 'blue', rewardProb: 1, isHiddenOutcome: false },
        //     { planet: 'planet_yellow', possibleRewardType: 'rock', rewardProb: 0, isHiddenOutcome: false },
        //     { planet: 'planet_red', possibleRewardType: 'red', rewardProb: 0, isHiddenOutcome: false },
        //     { planet: 'planet_blue', possibleRewardType: 'blue', rewardProb: 0, isHiddenOutcome: false },
        //     { planet: 'planet_yellow', possibleRewardType: 'rock', rewardProb: 0, isHiddenOutcome: false },
        //     { planet: 'planet_red', possibleRewardType: 'red', rewardProb: 0, isHiddenOutcome: false },
        //     { planet: 'planet_blue', possibleRewardType: 'blue', rewardProb: 0, isHiddenOutcome: false },
        //     { planet: 'planet_yellow', possibleRewardType: 'rock', rewardProb: 0, isHiddenOutcome: false },
        // ],
        7: [ // now trials with hidden outcome (and with time limit)
            { planet: 'planet_red', possibleRewardType: 'red', rewardProb: 1, isHiddenOutcome: true },
            { planet: 'planet_blue', possibleRewardType: 'blue', rewardProb: 1, isHiddenOutcome: true },
            { planet: 'planet_yellow', possibleRewardType: 'rock', rewardProb: 0, isHiddenOutcome: true },
            // { planet: 'planet_red', possibleRewardType: 'red', rewardProb: 1, isHiddenOutcome: true },
            // { planet: 'planet_blue', possibleRewardType: 'blue', rewardProb: 1, isHiddenOutcome: true },
            // { planet: 'planet_yellow', possibleRewardType: 'rock', rewardProb: 0, isHiddenOutcome: true },
            // { planet: 'planet_red', possibleRewardType: 'red', rewardProb: 0, isHiddenOutcome: true },
            // { planet: 'planet_blue', possibleRewardType: 'blue', rewardProb: 0, isHiddenOutcome: true },
            // { planet: 'planet_yellow', possibleRewardType: 'rock', rewardProb: 0, isHiddenOutcome: true },
        ],
        8: [ // consumption test
            {},
        ],
        9: [ // show summary screen
            {}
        ],
        // 28: [ // devaluation - one gem type
        //     { stim: 'blue', manipulation: 'devaluation' }
        // ],
        10: [ // devaluation - the other gem type
            { stim: 'red', manipulation: 'devaluation' }
        ],
        // 30: [ // show end of game summary screen of the SRO task (i.e., gold and related money won)
        //     {}
        // ],
        12: [ // gambles (with no time limit)
            { gambleType: 'easy' },
            // { gambleType: 'easy' },
            { gambleType: 'medium' },
            // { gambleType: 'medium' },
            { gambleType: 'hard' },
            // { gambleType: 'hard' },
            { gambleType: 'EV_ratio_1' },
            { gambleType: 'sanityCheck' },
        ],
        // 39: [ // gamble lottery (with win)
        //     {
        //         gamble_choices: [[2, 0.7], [7, 0.55], [3, 0.8], [6, 0.15], [1, 0.9], [4, 0.25], [5, 0.8], [4, 0.05], [1, 0.4], [2, 0.25], [3, 0.65], [3, 0.35], [5, 0.85], [6, 0.45], [7, 0.3], undefined, undefined, undefined], // will be shuffled
        //         lottery_gamble: [5, 0.8],
        //         lottery_win: true,
        //     }
        // ],
        14: [ // mixed trials (SRO and gambles) - the gambleType will be randomly mixed between the trials.
            { gambleType: 'easy', planet: 'planet_red', possibleRewardType: 'red', rewardProb: 1, isHiddenOutcome: false },
            { gambleType: 'easy', planet: 'planet_blue', possibleRewardType: 'blue', rewardProb: 1, isHiddenOutcome: false },
            { gambleType: 'easy', planet: 'planet_yellow', possibleRewardType: 'rock', rewardProb: 0, isHiddenOutcome: false },
            { gambleType: 'medium', planet: 'planet_red', possibleRewardType: 'red', rewardProb: 0, isHiddenOutcome: false },
            { gambleType: 'medium', planet: 'planet_blue', possibleRewardType: 'blue', rewardProb: 0, isHiddenOutcome: false },
            { gambleType: 'medium', planet: 'planet_yellow', possibleRewardType: 'rock', rewardProb: 0, isHiddenOutcome: false },
            { gambleType: 'hard', planet: 'planet_red', possibleRewardType: 'red', rewardProb: 0, isHiddenOutcome: false },
            { gambleType: 'hard', planet: 'planet_blue', possibleRewardType: 'blue', rewardProb: 0, isHiddenOutcome: false },
            { gambleType: 'hard', planet: 'planet_yellow', possibleRewardType: 'rock', rewardProb: 0, isHiddenOutcome: false },
            // { gambleType: 'EV_ratio_1', planet: 'planet_red', possibleRewardType: 'red', rewardProb: 1, isHiddenOutcome: false },
            // { gambleType: 'sanityCheck', planet: 'planet_blue', possibleRewardType: 'blue', rewardProb: 1, isHiddenOutcome: false },
            // { gambleType: 'easy', planet: 'planet_yellow', possibleRewardType: 'rock', rewardProb: 0, isHiddenOutcome: false },
            // { gambleType: 'easy', planet: 'planet_red', possibleRewardType: 'red', rewardProb: 0, isHiddenOutcome: false },
            // { gambleType: 'medium', planet: 'planet_blue', possibleRewardType: 'blue', rewardProb: 0, isHiddenOutcome: false },
            // { gambleType: 'medium', planet: 'planet_yellow', possibleRewardType: 'rock', rewardProb: 0, isHiddenOutcome: false },
            // { gambleType: 'hard', planet: 'planet_red', possibleRewardType: 'red', rewardProb: 0, isHiddenOutcome: false },
            // { gambleType: 'hard', planet: 'planet_blue', possibleRewardType: 'blue', rewardProb: 0, isHiddenOutcome: false },
            // { gambleType: 'sanityCheck', planet: 'planet_yellow', possibleRewardType: 'rock', rewardProb: 0, isHiddenOutcome: false },
        ],
    },
    lastInstructionsPageExplainsDemo: false,
    instructions_test_questions: {
        toRandomizeQuestions: false,
        dont_know_answer: "I don't know.",
        1: {
            question: 'What is the cost of digging through all 3 layers of a planet (if dug in the correct order)?',
            correct_answer: '3 gold units.',
            distractor_1: '1 gold unit.',
            distractor_2: '5 gold units.',
            distractor_3: "It's free",
        },
        2: {
            question: 'Which planets contain gems?',
            correct_answer: 'ONLY the RED and BLUE planets.',
            distractor_1: 'ONLY the RED and YELLOW planets.',
            distractor_2: 'ONLY the YELLOW and BLUE planets.',
            distractor_3: 'ALL planets.',
        },
        3: {
            question: 'Is the chance of finding gems on each planet varying over time?',
            correct_answer: 'No, it is always the same for each planet.',
            distractor_1: 'Yes, it varies all the time.',
            distractor_2: 'Only on periods with green ice.',
            distractor_3: 'Only at the first half of the game.',
        },
        4: {
            question: "What happens if AN ASTRONAUT decides to leave the planet they were based on?",
            correct_answer: "THAT planet's gems become worthless (can't be sold in exchange for gold).",
            distractor_1: "ALL gems become worthless (can't be sold in exchange for gold).",
            distractor_2: "ALL gem types will be sold to an astronaut on a different planet.",
            distractor_3: "Gems of the gem type associated ith THAT planet can be sold only if collected in a meteor shower.",
        },
        5: {
            question: 'How much gold do I get when selling gems to the astronauts?',
            correct_answer: '20 gold units per gem.',
            distractor_1: 'The amount constantly varies.',
            distractor_2: '1 gold unit per gem.',
            distractor_3: 'Either 5 or 15 gold units per gem, depending on the gem type.',
        },
        6: {
            question: 'What happens with collected green icy objects?',
            correct_answer: 'I will defrost them at the end of the round to uncover rocks/gems.',
            distractor_1: 'Like rocks, they are worthless.',
            distractor_2: 'They can each be sold for 100 units of gold.',
            distractor_3: 'They allow free attempts to dig on a planet.',
        },
        7: {
            question: "When can I benefit from NOT DIGGING when visiting a planet?", // another phrasign: "When is it better NOT TO DIG when visiting a planet?",
            correct_answer: "When visiting the yellow planet AND when visiting a planet from which the astronaut based on it has left.",
            distractor_1: "Never. I shbould always dig in order to look for gems.",
            distractor_2: "When it is a green ice period.",
            distractor_3: "ALWAYS, digging would never benfit me.",
        },
        8: {
            question: 'Which statement is FALSE with respect to meteor showers?',
            correct_answer: `Gems collected on meteor showers can be sold even if the astronaut interested in them has left their planet.`,
            distractor_1: 'I would have 12 seconds during which I can collect the scattered objects.',
            distractor_2: 'Each attempt to collect an object (mouse click) costs 10 units of gold.',
            distractor_3: 'Collected objects are added to my resources (and treated normally at the end of the round).',
        },
        9: {
            question: 'Which statement is true about the order of events in a trial with mixed tasks?',
            correct_answer: 'A pair of galaxies is presented &rarr; I visit a planet (and can dig) &rarr; I can choose between these galaxies.',
            distractor_1: 'A planet is presented &rarr; I view and choose between a pair of galaxies &rarr; I can dig on the planet I visited.',
            distractor_2: 'There are no such trials.',
            distractor_3: 'The order is random.',
        },
        10: {
            question: "What if I don't choose between the two galaxies presented in a trial?",
            correct_answer: "If this particular trial is selected in the lottery I would get nothing (so I better try to make a choice).",
            distractor_1: "This trial cannot be selected in the lottery (so I better not make a choice if I don't like my options).",
            distractor_2: "The game would not proceed until I make a choice.",
            distractor_3: "The game will end immediately.",
        },
        11: {
            question: "If a galaxy with around 60% FULL BAR and a $5 SUM is selected for the lottery, it means that:",
            correct_answer: "I have 60% chance to WIN $5 and 40% of NO REWARD.",
            distractor_1: "I have 40% chance TO WIN $5 and 60% of NO REWARD.",
            distractor_2: "I have 60% chance TO WIN $5 and 40% to LOSE $5.",
            distractor_3: "I have 40% chance TO WIN $5 and 60% to LOSE $5.",
        },
        12: {
            question: 'What is the duration of the game?',
            correct_answer: 'It is not pre-determined. It can last between 15 to 60 minutes.',
            distractor_1: '15 minutes.',
            distractor_2: '30 minutes.',
            distractor_3: '60 minutes.',
        },
        13: {
            question: 'What are the ways to win real money in this game?',
            correct_answer: 'Try to accumulate as much gold as possible. Also, choose between galaxies with different probabilities to win different sums money.',
            distractor_1: 'There is no way to win real money in this game.',
            distractor_2: 'Defeat the astronauts from the blue and red planets in space racing.',
            distractor_3: "Avoid choosing between galaxies when I don't like both prospects and focus on collecting gems on the yellow planet.",
        },
        // [replace_here_ with_a_number]: {
        // 	question: '',
        // 	correct_answer: '',
        // 	distractor_1: '',
        // 	distractor_2: '',
        // 	distractor_3: '',
        // },
    },
};
// what happens if no galaxy has been chosen?
// which keys are in use?
// Lottey
