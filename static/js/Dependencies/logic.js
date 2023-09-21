// ****************************************************************
//                           FUNCTIONS:
// ---------------------------------------------------------------
function getPseuduRandomHiddenBlocksNumbers(n_dual_blocks, proportion_hiddenOutcome_blocks) {
    // throw an error if the proportion is larger than 1/2
    if (proportion_hiddenOutcome_blocks > 0.5) {
        throw new Error('proportion_hiddenOutcome_blocks cannot be larger than 0.5');
    }
    var n_hiddenOutcome_blocks = n_dual_blocks * proportion_hiddenOutcome_blocks;
    // add an error if n_hiddenOutcome_blocks  is not a round number:
    if (n_hiddenOutcome_blocks % 1 != 0) {
        throw new Error('n_hiddenOutcome_blocks is not a round number');
    }
    var indicesForHiddenOutcomeBlocks = [n_dual_blocks];
    for (var i = 0; i < n_hiddenOutcome_blocks - 1; i++) {
        var randomBlockNum = Math.floor(Math.random() * (n_dual_blocks - 2)) + 1; // the minus 2 is because I already assigned the last block to be with hidden outcome
        while (!!indicesForHiddenOutcomeBlocks.filter(x => Math.abs(x - randomBlockNum) < 2).length) { // check that there are no two subsequent blocks with hidden outcome
            randomBlockNum = Math.floor(Math.random() * (n_dual_blocks - 2)) + 1; // the minus 2 is because I already assigned the last block to be with hidden outcome
        }
        indicesForHiddenOutcomeBlocks.push(randomBlockNum);
    }
    indicesForHiddenOutcomeBlocks.sort()
    return indicesForHiddenOutcomeBlocks;
}

// function to duplicate array elements according to a given proportion and total number of elements:
function duplicateArrayElementsProportionally(array, matchingProportionArray, total_n_elements) {
    var newArray = [];
    for (var i = 0; i < array.length; i++) {
        newArray.push(...Array(Math.round(matchingProportionArray[i] * total_n_elements)).fill(array[i]));
    }
    return newArray;
}

// function to calculate the worth of each gold unit:
function calculateGoldWorth(settings, group, manipulation_map_by_block) {
    // ------------------------------------------------------------------------------
    // Calculating expected gold acquiring:
    // ------------------------------------------------------------------------------
    // Calclating ideal gold collection:
    // ------------------------------------------------
    var n_blocks_w_devaluation = settings.general.n_total_blocks(group) - settings.general.blockAssignment_by_group[group].devaluation_blocks[0] + 1
    var n_dual_blocks = settings.general.blockAssignment_by_group[group].blockTypesArray.filter(x => x == 'dual').length
    var n_SRO_only_blocks = settings.general.blockAssignment_by_group[group].blockTypesArray.filter(x => x == 'SRO_only').length
    var n_regular_dual_blocks = n_dual_blocks - n_blocks_w_devaluation
    // get the of expected valuable gems accumulated in the SEQUENCE TASK (in optimal behavior):
    var n_potentialGemTrials_per_dual_block = settings.SRO_task.stim_repetition_per_block_in_dual * 2
    var n_potentialGemTrials_per_SRO_only_block = settings.SRO_task.stim_repetition_per_block_in_SRO_only * 2
    var n_potentialGemTrials_per_deval_block = n_potentialGemTrials_per_dual_block / 2
    // total number of trials with of potential valuable gems in the sequence task:
    var n_potentialGemTrials_in_dual_blocks_total = n_potentialGemTrials_per_dual_block * n_regular_dual_blocks
    var n_potentialGemTrials_in_SRO_only_blocks_total = n_potentialGemTrials_per_SRO_only_block * n_SRO_only_blocks
    var n_potentialGemTrials_deval_total = n_potentialGemTrials_per_deval_block * n_blocks_w_devaluation
    // total potential trials with valuable gems in the sequence task:
    var total_n_potentialGemTrials = n_potentialGemTrials_in_dual_blocks_total + n_potentialGemTrials_in_SRO_only_blocks_total + n_potentialGemTrials_deval_total
    // total expected valuable gems in the sequence task:
    var maxGemProbability = Math.max(...Object.keys(settings.SRO_task.planet_reward_info).map(x => settings.SRO_task.planet_reward_info[x]['probability']))
    var expected_valuedGems_inSeqTask = total_n_potentialGemTrials * maxGemProbability

    // get the number of meteor showers:
    var n_meteorShower_independent = settings.general.blockAssignment_by_group[group].independentConsumptionTest_blocks.length;
    var n_meteorShower_devaluation = Object.keys(manipulation_map_by_block).map(key => manipulation_map_by_block[key].manipulation == 'devaluation').filter(x => !!x).length;
    // get the of expected valuable gems accumulated in the METEOR SHOWERS (in optimal behavior):
    var valuedGems_meteorShower_regular = n_meteorShower_independent * (settings.consumptionTest.nStim / 2 + 3) // the +3 is for the ice (just an estimation)
    var valuedGems_meteorShower_devaluation = n_meteorShower_devaluation * (settings.consumptionTest.nStim / 4 + 2) // the +2 is for the ice (just an estimation)
    // total expected valuable gems in the meteor showers:
    var valuedGems_inMeteorShowers = valuedGems_meteorShower_regular + valuedGems_meteorShower_devaluation

    // total expected valuable gems:
    var totalExpectedValuedGems = expected_valuedGems_inSeqTask + valuedGems_inMeteorShowers;
    // total expected valuable gems:
    var totalGold = totalExpectedValuedGems * settings.SRO_task.rewardWorth;

    // Calculating minimum cost in ideal gem collection:
    // ------------------------------------------------
    var cost_in_seq_trials = total_n_potentialGemTrials * settings.SRO_task.action_cost * 3; // 3 is for the 3 actions in the sequence task
    var cost_in_meteor_showers = valuedGems_inMeteorShowers * settings.consumptionTest.action_cost // 2 is for the 2 actions in the meteor showers
    var totalCost = cost_in_seq_trials + cost_in_meteor_showers;

    // ------------------------------------------------
    var idealTotalGoldAcquirement = totalGold - totalCost;
    var gold_unit_worth = settings.SRO_task.maxDollarsInSRO_task / idealTotalGoldAcquirement;
    // ------------------------------------------------------------------------------
    return gold_unit_worth;
}

// ****************************************************************
//           LOGIC (calculate and design blocks and trials):
// ----------------------------------------------------------------
var logic = {
    create_taskTimeline: function (settings, subNum) {
        // counterbalancing
        // ----------------------------------------------------------------
        // sequence and stimulus condition:
        var possibleRewardSequences = settings.SRO_task.possibleRewardSequences;
        var counterBalanceNum = subNum % 4;
        switch (counterBalanceNum) {
            case 0:
                var conditionComponents = {
                    planet_red: { seq: possibleRewardSequences[0], stim_condition: 'still_valued' },
                    planet_blue: { seq: possibleRewardSequences[1], stim_condition: 'devalued' },
                }
                break;
            case 1:
                var conditionComponents = {
                    planet_red: { seq: possibleRewardSequences[0], stim_condition: 'devalued' },
                    planet_blue: { seq: possibleRewardSequences[1], stim_condition: 'still_valued' },
                }
                break;
            case 2:
                var conditionComponents = {
                    planet_red: { seq: possibleRewardSequences[1], stim_condition: 'still_valued' },
                    planet_blue: { seq: possibleRewardSequences[0], stim_condition: 'devalued' },
                }
                break;
            case 3:
                var conditionComponents = {
                    planet_red: { seq: possibleRewardSequences[1], stim_condition: 'devalued' },
                    planet_blue: { seq: possibleRewardSequences[0], stim_condition: 'still_valued' },
                }
                break;
        }
        conditionComponents.planet_yellow = { seq: settings.SRO_task.nonRewardingSequences[0], stim_condition: undefined };

        // group assignment:
        if (settings.is_group_assignment_predetermined) {
            var group = settings.group_if_predetermined;
        } else {
            var groupAssignmentNum = subNum % 8;
            var group = groupAssignmentNum < 4 ? 'short' : 'extensive';
        }

        console.log(conditionComponents);
        console.log(group);


        // Assigning blocks:
        // -------------------------------------------------------------
        // define BLOCK TYPES: 'DUAL' and 'GAMBLES_ONLY':
        var blockTypesArray = settings.general.blockAssignment_by_group[group].blockTypesArray;

        // assign the indices of the HIDDEN OUTCOME BLOCKS:
        var indicesForHiddenOutcomeBlocks = settings.general.blockAssignment_by_group[group].hidden_outcome_blocks

        // determine which stimulus is devalued (condition):
        // -------------------------------------------------------------
        // Create manipulation/devaluation map:
        var devaluedOutcome = Object.keys(conditionComponents).filter(x => conditionComponents[x].stim_condition == 'devalued')[0].split('_')[1];
        var manipulation_map_by_block = {};
        manipulation_map_by_block[settings.general.blockAssignment_by_group[group].devaluation_blocks[0]] = { 'stim': devaluedOutcome, 'condition': 'devalued', 'manipulation': 'devaluation' };

        // create the sequence of blocks:
        var taskTimeline_var = [];
        for (var blockNum = 1; blockNum <= settings.general.n_total_blocks(group); blockNum++) {

            // create the the trials for the dual blocks:
            // -----------------------------------------------------------
            if (blockTypesArray[blockNum - 1] == 'dual') {
                // handle block level variables:
                // --------------------------------
                // ** SRO: **
                var isHiddenOutcomeBlock = !!indicesForHiddenOutcomeBlocks.filter(x => x == blockNum).length;
                // manipulation status:
                var isDevalBlock = Object.keys(manipulation_map_by_block).map(Number).includes(blockNum);
                var manipulation_status = {
                    'red': isDevalBlock && manipulation_map_by_block[blockNum].stim == 'red' ? manipulation_map_by_block[blockNum].manipulation : undefined,
                    'blue': isDevalBlock && manipulation_map_by_block[blockNum].stim == 'blue' ? manipulation_map_by_block[blockNum].manipulation : undefined,
                    'rock': undefined,
                }
                // create trial array (SRO-related):
                var initial_stim_ind_array = Array(settings.SRO_task.stim_repetition_per_block_in_dual).fill(Array.from({ length: settings.SRO_task.n_stimuli() }, (_, i) => i + 1)).flat()
                var [stim_ind, stim_ind_shuffled_indices] = initial_stim_ind_array.shuffleWithIndex();

                // ** Gambles: **
                // make gambles with same proportion of gamble types per SRO type (and according to their pre-defined proportion):
                var initial_gambleType_array = duplicateArrayElementsProportionally(Object.keys(settings.gambles.gambleType_trial_propotion), Object.values(settings.gambles.gambleType_trial_propotion), settings.SRO_task.n_SRO_trials_per_block_in_dual())

                // get the block planets:
                var block_planet = stim_ind.map(x => 'planet_' + settings.SRO_task.planets[x - 1])
                var SRO_trials = {
                    trialNum: Array.from({ length: settings.SRO_task.n_SRO_trials_per_block_in_dual() }, (_, i) => i + 1), // This create array in range of n_SRO_trials_per_block_in_dual (starting at 1)
                    stim_ind: stim_ind,
                    planet: block_planet,
                    possibleRewardType: block_planet.map(x => settings.SRO_task.planet_reward_info[x]['rewardType']),
                    rewardProb: block_planet.map(x => settings.SRO_task.planet_reward_info[x]['probability']),
                    key_seq: block_planet.map(x => conditionComponents[x]['seq']),
                    stim_condition: block_planet.map(x => conditionComponents[x]['stim_condition']),
                    gambleType: stim_ind_shuffled_indices.map(x => initial_gambleType_array[x]),
                }

                // Create timeline variable (actual trials):
                var blockTimeline_var = SRO_trials.trialNum.map((x, i) => {
                    return {
                        blockNum: blockNum,
                        blockType: 'dual',
                        trialNum: x,
                        stim_ind: SRO_trials.stim_ind[i],
                        planet: SRO_trials.planet[i],
                        stim_condition: SRO_trials.stim_condition[i],
                        key_seq: SRO_trials.key_seq[i],
                        possibleRewardType: SRO_trials.possibleRewardType[i],
                        rewardProb: SRO_trials.rewardProb[i],
                        redOutcomeStatus: manipulation_status['red'],
                        blueOutcomeStatus: manipulation_status['blue'],
                        isHiddenOutcome: isHiddenOutcomeBlock,
                        gambleType: SRO_trials.gambleType[i],
                    }
                });


                // create the the trials for the SRO-only blocks:
                // -----------------------------------------------------------
            } else if (blockTypesArray[blockNum - 1] == 'SRO_only') {
                // handle block level variables:
                // --------------------------------
                // ** SRO: **
                var isHiddenOutcomeBlock = !!indicesForHiddenOutcomeBlocks.filter(x => x == blockNum).length;
                // manipulation status:
                var isDevalBlock = Object.keys(manipulation_map_by_block).map(Number).includes(blockNum);
                var manipulation_status = {
                    'red': isDevalBlock && manipulation_map_by_block[blockNum].stim == 'red' ? manipulation_map_by_block[blockNum].manipulation : undefined,
                    'blue': isDevalBlock && manipulation_map_by_block[blockNum].stim == 'blue' ? manipulation_map_by_block[blockNum].manipulation : undefined,
                    'rock': undefined,
                }
                // create trial array (SRO-related):
                var initial_stim_ind_array = Array(settings.SRO_task.stim_repetition_per_block_in_SRO_only).fill(Array.from({ length: settings.SRO_task.n_stimuli() }, (_, i) => i + 1)).flat()
                var [stim_ind, stim_ind_shuffled_indices] = initial_stim_ind_array.shuffleWithIndex();

                // get the block planets:
                var block_planet = stim_ind.map(x => 'planet_' + settings.SRO_task.planets[x - 1])
                var SRO_trials = {
                    trialNum: Array.from({ length: settings.SRO_task.n_SRO_trials_per_block_in_SRO_only() }, (_, i) => i + 1), // This create array in range of n_SRO_trials_per_block_in_SRO_only (starting at 1)
                    stim_ind: stim_ind,
                    planet: block_planet,
                    possibleRewardType: block_planet.map(x => settings.SRO_task.planet_reward_info[x]['rewardType']),
                    rewardProb: block_planet.map(x => settings.SRO_task.planet_reward_info[x]['probability']),
                    key_seq: block_planet.map(x => conditionComponents[x]['seq']),
                    stim_condition: block_planet.map(x => conditionComponents[x]['stim_condition']),
                }

                // Create timeline variable (actual trials):
                var blockTimeline_var = SRO_trials.trialNum.map((x, i) => {
                    return {
                        blockNum: blockNum,
                        blockType: 'SRO_only',
                        trialNum: x,
                        stim_ind: SRO_trials.stim_ind[i],
                        planet: SRO_trials.planet[i],
                        stim_condition: SRO_trials.stim_condition[i],
                        key_seq: SRO_trials.key_seq[i],
                        possibleRewardType: SRO_trials.possibleRewardType[i],
                        rewardProb: SRO_trials.rewardProb[i],
                        redOutcomeStatus: manipulation_status['red'],
                        blueOutcomeStatus: manipulation_status['blue'],
                        isHiddenOutcome: isHiddenOutcomeBlock,
                    }
                });

                // create the the trials for the gambles-only blocks:
                // -----------------------------------------------------------
            } else if (blockTypesArray[blockNum - 1] == 'gambles_only') {
                // create trial array (gamble-related):
                var gamble_only_trials = {
                    trialNum: Array.from({ length: settings.gambles.trials_per_only_gamble_block }, (_, i) => i + 1), // This create array in range of settings.gambles.trials_per_only_gamble_block (starting at 1)
                    gambleType: duplicateArrayElementsProportionally(Object.keys(settings.gambles.gambleType_trial_propotion), Object.values(settings.gambles.gambleType_trial_propotion), settings.gambles.trials_per_only_gamble_block).shuffle(),
                }

                // Create timeline variable (actual trials):
                var blockTimeline_var = gamble_only_trials.trialNum.map((x, i) => {
                    return {
                        blockNum: blockNum,
                        blockType: 'gambles_only',
                        trialNum: x,
                        gambleType: gamble_only_trials.gambleType[i],
                    }
                });
            }

            // add the block to the blockSequence:
            taskTimeline_var.push(blockTimeline_var);
        }
        taskTimeline_var = taskTimeline_var.flat();
        // add a key with the glocal index number in taskTimeline_var:
        taskTimeline_var = taskTimeline_var.map((x, i) => ({ ...x, timeLineVar_ind: i }));

        // Get the worth of each gold unit expected gold acquiring:
        var gold_unit_worth = calculateGoldWorth(settings, group, manipulation_map_by_block);
        // ------------------------------------------------------------------------------

        return [taskTimeline_var, manipulation_map_by_block, gold_unit_worth, group, conditionComponents, blockTypesArray];
    },

    create_gambleArraysByType: function (settings) {

        // Assemble all possible combinations of reward amount and probability:
        var winProbOptions = [];
        for (var win = settings.gambles.winMin; win <= settings.gambles.WinMax + 0.001; win += settings.gambles.winStep) {
            for (var prob = settings.gambles.probMin; prob <= settings.gambles.probMax + 0.001; prob += settings.gambles.probStep) {
                winProbOptions.push([Number(win.toFixed(2)), Number(prob.toFixed(2))]);
            }
        }
        // create all possible comparisons of winProbOptions/ EVs / EVs ratios:
        var winProbComparisons = comparisons(winProbOptions, 2);
        var winProbComparisons_EVs = winProbComparisons.map(x => ([Number((x[0][0] * x[0][1]).toFixed(5)), Number((x[1][0] * x[1][1]).toFixed(5))]))
        var winProbComparisons_EV_ratio = winProbComparisons_EVs.map(x => Number((Math.exp(Math.abs(Math.log(x[0] / x[1])))).toFixed(5)));


        // Identify ambiguous gambles and assign gambles to relevant difficulty level and types (easy, medium, hard, sanity check, EV ratio1):
        // ------------------------------------------------------------------------------------------------------------------------------------
        // create a boolean indicating where the probability of one element is higher than the other while the win amount is smaller:
        var ambiguousGambles_mask = winProbComparisons.map(x => {
            return ((x[0][0] > x[1][0] && x[0][1] < x[1][1]) || (x[0][0] < x[1][0] && x[0][1] > x[1][1]))
        });

        var ambiguousGambles = winProbComparisons.filter((_, i) => ambiguousGambles_mask[i]);
        var ambiguousGambles_EVs = winProbComparisons_EVs.filter((_, i) => ambiguousGambles_mask[i]);
        var ambiguousGambles_EV_ratio = winProbComparisons_EV_ratio.filter((_, i) => ambiguousGambles_mask[i]);

        // ***** ambigous gambles with the SAME EVs [EV RATIO=1] (Ideal for risk aversion/seeking identification): *****
        var EV_ratio_1_gambles = ambiguousGambles.filter((_, i) => ambiguousGambles_EV_ratio[i] == 1);

        // ambigous gambles with the EV ratio which is not 1:
        var ambiguousGambles_of_EV_ratio_not_1 = ambiguousGambles.filter((_, i) => ambiguousGambles_EV_ratio[i] != 1);
        var ambiguousGambles_of_EV_ratio_not_1_EVs = ambiguousGambles_EVs.filter((_, i) => ambiguousGambles_EV_ratio[i] != 1);
        var ambiguousGambles_of_EV_ratio_not_1_EV_ratio = ambiguousGambles_EV_ratio.filter((_, i) => ambiguousGambles_EV_ratio[i] != 1);

        // divide the ambiguous gambles to difficulty levels:
        var easyGamblesMask = ambiguousGambles_of_EV_ratio_not_1_EV_ratio.map(x => x > settings.gambles.difficulty_by_EV_ratio.easy[0] && x <= settings.gambles.difficulty_by_EV_ratio.easy[1])
        var mediumGamblesMask = ambiguousGambles_of_EV_ratio_not_1_EV_ratio.map(x => x > settings.gambles.difficulty_by_EV_ratio.medium[0] && x <= settings.gambles.difficulty_by_EV_ratio.medium[1])
        var hardGamblesMask = ambiguousGambles_of_EV_ratio_not_1_EV_ratio.map(x => x > settings.gambles.difficulty_by_EV_ratio.hard[0] && x <= settings.gambles.difficulty_by_EV_ratio.hard[1])

        // ***** get EASY, MEDIUM, HARD gambles: *****
        var easyGambles = ambiguousGambles_of_EV_ratio_not_1.filter((_, i) => easyGamblesMask[i])
        var mediumGambles = ambiguousGambles_of_EV_ratio_not_1.filter((_, i) => mediumGamblesMask[i])
        var hardGambles = ambiguousGambles_of_EV_ratio_not_1.filter((_, i) => hardGamblesMask[i])

        // ***** SANITY CHECK gambles (i.e., unambiguous gambles): *****
        var sanityCheck_Gambles = winProbComparisons.filter((_, i) => !ambiguousGambles_mask[i]);
        var sanityCheck_Gambles_EVs = winProbComparisons_EVs.filter((_, i) => !ambiguousGambles_mask[i]);
        var sanityCheck_Gambles_EV_ratio = winProbComparisons_EV_ratio.filter((_, i) => !ambiguousGambles_mask[i]);

        // Create an object with all the gamble arrays
        return {
            easy: easyGambles,
            medium: mediumGambles,
            hard: hardGambles,
            sanityCheck: sanityCheck_Gambles,
            EV_ratio_1: EV_ratio_1_gambles,
        }
    },
}






// ARCHIVE:


/////////////////////////////////////
// create a matrix of all possible comparisons of the two possible responses (for the gamble blocks):

// var gambleDifficultyAssignment = { // the values are referring to the EV ratios; lower boundry is exclusive, upper boundry is inclusive
//     easy: [1, 1.5],
//     medium: [1.5, 2.5],
//     hard: [2.5, Infinity],
// }




// // Test expected winnings in $:
// XX = ambiguousGambles_EVs.map(x => Number((Math.max(x[0], x[1])).toFixed(5)))
// var avg2 = XX.reduce((a, b) => a + b) / XX.length; // 2.4036340852130404

// gamble types:
// var gambleTypes = ['easy', 'medium', 'hard', 'same_EV', 'sanity_check'];


// ['easy', 'medium', 'hard', 'same_EV', 'sanity_check'];

// create a boolean array indicating whether the two options are equal:
// var winProbMatrixComparisons_isEqual = winProbComparisons.map(x => x[0][0] == x[1][0] && x[0][1] == x[1][1]);

