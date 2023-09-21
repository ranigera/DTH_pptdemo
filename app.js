var runApp = async function () {

    [uid] = await initDB(settings);
    // ---------------------------------------------------------------------------------------
    // Check ELIGIBILITY and get SUBJECT NUMBER(and prolific subjectID):
    // ---------------------------------------------------------------------------------------
    [canExcecuteGame, subjectID, subNum, eligibility_message] = await check_eligibility()
    if (!canExcecuteGame) {
        console.log('CANNOT EXECUTE GAME')
        document.getElementById('consent').innerHTML = `*** ${eligibility_message} ***`;
        document.getElementById('header_title').innerHTML = "";
        return;
    }

    // ---------------------------------------------------------------------------------------
    // TASK PREPARATION:
    // ---------------------------------------------------------------------------------------
    // Prepare task IMAGES (preloading and creating variables):
    // -------------------------------------------------------------
    console.log("Preloading images...")
    preloadImages = settings.createImagesPaths();
    settings.createImageVariables() // create a variable for each image to be used in the htmls.

    // Create timeline variable and gamble arrays:
    // -------------------------------------------------------------
    var gambles = logic.create_gambleArraysByType(settings) // create gamble arrays (by type; i.e., easy, medium, hard, sanity check, EV ratio 1)
    var [taskTimeline_var, manipulation_map_by_block, gold_unit_worth, group, conditionComponents, blockTypesArray] = logic.create_taskTimeline(settings, subNum);

    // Create main task timeline, instructions timeline (must come after the task time line), and finish procedure:
    // -------------------------------------------------------------
    task_trialProcedure = buildTask(group, gambles, taskTimeline_var, manipulation_map_by_block, gold_unit_worth);
    completeTutorialLoop = buildInstructions(taskTimeline_var);
    finish_procedure = buildFinishProcedure();

    // ---------------------------------------------------------------------------------------
    // CREATE MAIN TIMELINE:
    // ---------------------------------------------------------------------------------------
    var timeline = [];

    // Initial procedures (go fullscreen and demographic questions):
    // -------------------------------------------------------------
    // timeline.push(go_fullscreen);
    // timeline.push(demographic_questions);                       // defined in questionnaires.js

    // INSTRUCTIONS & DEMO & COMPREHENSION TEST:
    // -------------------------------------------------------------
    timeline.push(preLoadInstructionsImages);                   // defined in setInstructions.js
    timeline.push(disable_scrolling);                           // defined in setTask.js
    timeline.push(completeTutorialLoop);                        // defined in setInstructions.js

    // Task & Questionnaires
    // -------------------------------------------------------------
    // timeline.push(task_trialProcedure);                          // defined in setTask.js
    timeline.push(enable_scrolling);                             // defined in setTask.js
    // timeline.push(questionnaire_procedure);                      // defined in questionnaires.js; it also includes debriefing
    timeline.push(finish_procedure);

    // ---------------------------------------------------------------------------------------
    // INFORMED CONSENT + INITIAL DATA SAVING (if confirmed):
    // ---------------------------------------------------------------------------------------

    // ---------------------------------------------------------------------------------------
    // RUN THE GAME:
    // ---------------------------------------------------------------------------------------
    jsPsych.init({
        timeline: timeline,
        preload_images: unique(preloadImages),
        on_finish: function () {
            //jsPsych.data.displayData(); //can be commented out later on
            console.log('The experiment is over')
        },
    });
};

// *******************
// * Run Task
// *******************
runApp();
