package com.littlemind.domain;
import java.util.List;
/** Deterministic educational observation index. Inputs are rubric levels 1..4. */
public final class DevelopmentIndexCalculator {
 private DevelopmentIndexCalculator() {}
 public static double calculate(List<Integer> scores,List<Double> weights) {
  if(scores==null||weights==null||scores.isEmpty()||scores.size()!=weights.size()) throw new IllegalArgumentException("Scores and weights must be non-empty and equal length");
  double weighted=0,totalWeight=0;
  for(int i=0;i<scores.size();i++){int score=scores.get(i);double weight=weights.get(i);
   if(score<1||score>4) throw new IllegalArgumentException("Rubric scores must be 1..4");
   if(!Double.isFinite(weight)||weight<0) throw new IllegalArgumentException("Weights must be finite and non-negative");
   weighted+=(score-1)*weight;totalWeight+=3*weight;
  }
  if(totalWeight==0) throw new IllegalArgumentException("At least one weight must be positive");
  return Math.round(weighted/totalWeight*10000.0)/100.0;
 }
 public static String band(double index){if(index<25)return "Seedling";if(index<50)return "Sprout";if(index<75)return "Blooming";return "Shining";}
}