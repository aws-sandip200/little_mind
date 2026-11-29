package com.littlemind.domain;
import java.util.List;
/** Weighted Catching Power Index for normalized trial dimensions (0..100). */
public final class CatchingPowerCalculator {
 private CatchingPowerCalculator(){}
 public static double calculate(double acquisitionSpeed,double independence,double delayedRecall){
  for(double v:List.of(acquisitionSpeed,independence,delayedRecall)) if(!Double.isFinite(v)||v<0||v>100) throw new IllegalArgumentException("Trial values must be 0..100");
  return Math.round((.40*acquisitionSpeed+.25*independence+.35*delayedRecall)*100.0)/100.0;
 }
}