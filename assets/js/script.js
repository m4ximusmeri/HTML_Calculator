function getValues() {
    let n1 = document.getElementById("num1").value;
    let n2 = document.getElementById("num2").value;

    n1 = parseFloat(n1);
    n2 = parseFloat(n2);

    if (isNaN(n1) || isNaN(n2)) {
        alert("Zəhmət olmasa hər iki ədədi daxil et!");
        return null;
    }

    return [n1, n2];
}

// TOPLAMA
function add() {
    let nums = getValues();
    if (!nums) return;
    document.getElementById("result").value = nums[0] + nums[1];
}

// ÇIXMA
function sub() {
    let nums = getValues();
    if (!nums) return;
    document.getElementById("result").value = nums[0] - nums[1];
}

// VURMA
function mul() {
    let nums = getValues();
    if (!nums) return;
    document.getElementById("result").value = nums[0] * nums[1];
}

// BÖLMƏ
function divi() {
    let nums = getValues();
    if (!nums) return;

    if (nums[1] === 0) {
        alert("Sıfıra bölmək olmaz!");
        return;
    }

    document.getElementById("result").value = nums[0] / nums[1];
}
