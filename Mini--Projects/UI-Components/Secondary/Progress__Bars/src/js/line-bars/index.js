import { initLineBar1 } from "./lineBar1.js";
import { initLineBar2 } from "./lineBar2.js";
import { initLineBar3 } from "./lineBar3.js";

export function initLineBars() {
  initLineBar1();
  initLineBar2();
  initLineBar3(100);
}
