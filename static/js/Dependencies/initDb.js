var initDB = async function (settings) {
  // recheck if to turn on debug mode (see function to learn more):
  settings.turn_on_debug_mode_if_relevant();



  // a variable to track problems in data saving:
  window.uid = 9999999;
  return [uid];
}

// ----------------------------------------------
// DB functions:
// --------------------------

// ----------------------------------------------
// helper functions
// ----------------------------------------------
function divideData(data_obj, numParts) {
  const keyArray = Object.keys(data_obj)
  const keyArrayLength = keyArray.length;
  const chunkSize = Math.floor(keyArrayLength / numParts);
  let result = [];

  // divide key array into parts
  let startIndex = 0;
  for (let i = 0; i < numParts; i++) {
    let endIndex = startIndex + chunkSize;
    if (i === numParts - 1) {
      // last part, include remaining elements
      endIndex = keyArrayLength;
    }
    result.push(keyArray.slice(startIndex, endIndex));
    startIndex = endIndex;
  }
  // assemble the different parts of the data object
  result = result.map(x => extractPartOfObjectByKeys(data_obj, x));
  return result;
}

function extractPartOfObjectByKeys(obj, keys) {
  return Object.fromEntries(
    Object.entries(obj)
      .filter(([key, value]) => keys.includes(key))
  );
}

