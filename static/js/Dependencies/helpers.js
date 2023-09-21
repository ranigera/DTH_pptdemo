var dom_helper = {
    show: function (id) {
        this.remove_css_class(id, "hidden");
    },
    hide: function (id) {
        this.add_css_class(id, "hidden");
    },
    add_css_class: function (id, css_class) {
        document.getElementById(id).classList.add(css_class);
    },
    remove_css_class: function (id, css_class) {
        document.getElementById(id).classList.remove(css_class);
    },
    set_text: function (id, text) {
        document.getElementById(id).innerHTML = text;
    },
    append_html: function (id, html) {
        document.getElementById(id).insertAdjacentHTML('beforeend', html);
    },
    enable: function (id) {
        document.getElementById(id).disabled = false;
    },
    disable: function (id) {
        document.getElementById(id).disabled = true;
    },
    blink: function (id, ms) {
        this.show(id);
        setTimeout((function () { this.hide(id); }).bind(this), ms);
    },
    duplicate: function (id) {
        var original = document.getElementById(id);
        var clone = original.cloneNode(true); // "deep" clone

        var clone_id = id + this.get_timestamp();
        clone.id = clone_id;

        original.parentNode.appendChild(clone);

        return clone_id;
    },
    rerun_animation: function (id, anim_class) {
        var element = document.getElementById(id);
        element.classList.remove(anim_class);
        void element.offsetWidth; // trigger a DOM reflow
        element.classList.add(anim_class);
    },
    duplicateSerially: function (id, serialNumber) {
        var original = document.getElementById(id);
        var clone = original.cloneNode(true); // "deep" clone

        var clone_id = id + serialNumber;
        clone.id = clone_id;

        original.parentNode.appendChild(clone);

        return clone_id;
    },
    change_class_style: function (css_class, style, value) {
        var elements = document.getElementsByClassName(css_class);
        for (var i = 0; i < elements.length; i++) {
            elements[i].style[style] = value;
        }
    },
    removeElement: function (id) {
        var element = document.getElementById(id);
        element.parentNode.removeChild(element);
    },
    goTo: function (relativeUrl) {
        location.href = relativeUrl + location.search;
    },
    get_timestamp: function () {
        return (new Date()).getTime();
    },
};


//helper functions 
// --------------------------
Array.prototype.shuffle = function () {
    var i = this.length, j, temp;
    if (i == 0) return this;
    while (--i) {
        j = Math.floor(Math.random() * (i + 1));
        temp = this[i];
        this[i] = this[j];
        this[j] = temp;
    }
    return this;
}

// shuffle (inplace) and return also the shuffle index:
Array.prototype.shuffleWithIndex = function () {
    var i = this.length, j, temp;
    var shuffledIndices = Array.from(Array(i).keys());
    if (i == 0) return [this, shuffledIndices];
    while (--i) {
        j = Math.floor(Math.random() * (i + 1));
        temp = this[i];
        this[i] = this[j];
        this[j] = temp;
        temp = shuffledIndices[i];
        shuffledIndices[i] = shuffledIndices[j];
        shuffledIndices[j] = temp;
    }
    return [this, shuffledIndices];
}

// sample 1 element from an array without replacement:
Array.prototype.sampleWithoutReplacement = function () {
    if (this.length == 0) return this;
    var i = Math.floor(Math.random() * this.length);
    var chosenElement = this[i];
    this.splice(i, 1);
    return chosenElement;
}

Array.prototype.multiIndexOf = function (el) {
    var idxs = [];
    for (var i = this.length - 1; i >= 0; i--) {
        if (this[i] === el) {
            idxs.unshift(i);
        }
    }
    return idxs;
};

function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

// define comparisons function:
function comparisons(arr, n) {
    var newArr = [];
    (function f(t, inputArr, n) {
        if (n == 0) return newArr.push(t);
        for (var i = 0, len = inputArr.length; i <= len - n; i++) {
            f(t.concat([inputArr[i]]), inputArr.slice(i + 1), n - 1);
        }
    })([], arr, n);
    return newArr;
}

function wait(delay) {
    return new Promise(function (resolve) {
        setTimeout(resolve, delay);
    });
}

function delay(delay) {
    return wait(delay);
}

function getQueryVariable(variable) {
    var query = window.location.search.substring(1);
    var vars = query.split("&");
    for (var i = 0; i < vars.length; i++) {
        var pair = vars[i].split("=");
        if (pair[0] == variable) {
            return pair[1];
        }
    }
    return (false);
}

// data ralted functions:
// ----------------------------------------------------
function undefinedToNull(obj) {
    for (let prop in obj) {
        if (obj.hasOwnProperty(prop)) {
            if (typeof obj[prop] === 'object') {
                undefinedToNull(obj[prop]); // recursion
            } else if (obj[prop] === undefined) {
                obj[prop] = null;
            }
        }
    }
}

function removeDataByKey(obj, keyToRemove) {
    for (let prop in obj) {
        if (obj.hasOwnProperty(prop)) {
            if (prop === keyToRemove) {
                delete obj[prop];
            } else if (typeof obj[prop] === 'object') {
                removeDataByKey(obj[prop], keyToRemove); // recursion
            }
        }
    }
}

function keyExists(obj, key) {
    if (key in obj) {
        return true;
    }
    for (var k in obj) {
        if (typeof obj[k] === "object" && obj[k] !== null) {
            if (keyExists(obj[k], key)) {
                return true;
            }
        }
    }
    return false;
}


// from the (now deleted) file taskUtils.js
// -------------------------------------------------------------------------------

// Function go draw from a uniform distribution of specified bounds, inclusive
function getRandomIntInclusive(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min; //The maximum is inclusive and the minimum is inclusive
}

// Linspace function
function linspace(a, b, n) {
    if (typeof n === "undefined") n = Math.max(Math.round(b - a) + 1, 1);
    if (n < 2) { return n === 1 ? [a] : []; }
    var i, ret = Array(n);
    n--;
    for (i = n; i >= 0; i--) { ret[i] = (i * b + (n - i) * a) / n; }
    return ret;
}

// Get only unique values of array
function unique(array) {
    var filteredArray = array.filter(function (item, pos) {
        return array.indexOf(item) == pos;
    });
    return filteredArray
};

// -------------------------------------------------------------------------------

function getBrowserName() {
    var userAgent = navigator.userAgent;
    var browserName;

    if (userAgent.indexOf("Chrome") != -1) {
        browserName = "Google Chrome";
    } else if (userAgent.indexOf("Safari") != -1) {
        browserName = "Safari";
    } else if (userAgent.indexOf("Firefox") != -1) {
        browserName = "Mozilla Firefox";
    } else if (userAgent.indexOf("MSIE") != -1) {
        browserName = "Microsoft Internet Explorer";
    } else if (userAgent.indexOf("Edge") != -1) {
        browserName = "Microsoft Edge";
    } else if (userAgent.indexOf("Edg") != -1) {
        browserName = "Microsoft Edge (Chromium-based)";
    } else if (userAgent.indexOf("Opera") != -1) {
        browserName = "Opera";
    } else if (userAgent.indexOf("UCBrowser") != -1) {
        browserName = "UC Browser";
    } else {
        browserName = "Unknown";
    }

    return browserName;
}
