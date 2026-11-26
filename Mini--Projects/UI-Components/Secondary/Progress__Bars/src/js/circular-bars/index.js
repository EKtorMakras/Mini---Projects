import { initCircularBar1 } from "./circularBar1.js";
import { initCircularBar2 } from "./circularBar2.js";
import { initCircularBar3 } from "./circularBar3.js";

export function initCircularBars() {
  initCircularBar1();
  initCircularBar2(65);
  initCircularBar3(90);
}
