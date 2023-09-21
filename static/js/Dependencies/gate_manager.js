// All pages to be loaded
var check_eligibility = async function () {
    // define variables:
    // ------------------------------------------------------------------------------------------------------------
    var subNum = 99999999;
    var canExcecuteGame = true;
    var eligibility_message = '';

    //get subject ID from prolific or generate one
    if (window.location.search.indexOf('PROLIFIC_PID') > -1) {
        var subjectID = getQueryVariable('PROLIFIC_PID');
    }
    else {
        var subjectID = getRandomIntInclusive(0, 2000000); // if no prolific ID, generate random ID (for testing)
    }

    // make sure the subject is not using a mobile device:
    // ------------------------------------------------------------------------------------------------------------
    if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
        canExcecuteGame = false;
        eligibility_message = 'Sorry, this experiment does not work on mobile devices.';
        alert(eligibility_message);
    }

    // make sure the subject screen is not vertical:
    // ------------------------------------------------------------------------------------------------------------
    if (window.innerWidth / window.innerHeight < settings.minimum_screen_ratio) {
        canExcecuteGame = false;
        eligibility_message = 'Sorry, this experiment requires a wide screen aligned horizontally.';
        alert(eligibility_message);
    }

    return [canExcecuteGame, subjectID, subNum, eligibility_message]
};
