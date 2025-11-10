const target = document.getElementById("btn-chip");
const bigBlindChip = document.getElementById("big-blind");
const smallBlindChip = document.getElementById("small-blind");

let positionObject = {
  BTN: {
    sbLeft: "11%",
    sbBottom: "2%",
    bbLeft: "12%",
    bbBottom: "43%",
  },

  SB: {
    sbLeft: "48%",
    sbBottom: "-2%",
    bbLeft: "11%",
    bbBottom: "-5%",
  },

  UTG: {
    sbLeft: "78%",
    sbBottom: "55%",
    bbLeft: "78%",
    bbBottom: "-5%",
  },

  HJ: {
    sbLeft: "49%",
    sbBottom: "63%",
    bbLeft: "79%",
    bbBottom: "46%",
  },

  CO: {
    sbLeft: "11%",
    sbBottom: "53%",
    bbLeft: "48%",
    bbBottom: "52%",
  },
};

const mutationObserver = new MutationObserver((entries) => {
  let position = entries[0].target.classList[1];
  let positionValues = positionObject[position];

  bigBlindChip.style.left = positionValues.bbLeft;
  bigBlindChip.style.bottom = positionValues.bbBottom;  

  smallBlindChip.style.left = positionValues.sbLeft;
  smallBlindChip.style.bottom = positionValues.sbBottom;
});

mutationObserver.observe(target, { attributes: true });
