const math = body => `<math display="block">${body}</math>`;
const num = x => `<mn>${x}</mn>`;
const square = x => `<msup><mrow>${x}</mrow><mn>2</mn></msup>`;
const frac = (a,b) => `<mfrac><mrow>${a}</mrow>${b}</mfrac>`;
const mean = '<mover accent="true"><mi>x</mi><mo>¯</mo></mover>';
const delta = '<msub><mi>x</mi><mi>i</mi></msub><mo>−</mo>'+mean;

const sum = '<munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover>';
const variance = square('<mi>s</mi>')+'<mo>=</mo>';
const plus = '<mo>+</mo>', eq = '<mo>=</mo>';
