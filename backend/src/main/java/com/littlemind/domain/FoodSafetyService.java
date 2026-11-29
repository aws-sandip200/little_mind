package com.littlemind.domain;
import java.util.*;
/** Allergy and explicit-allergy preference exclusions are mandatory, never advisory. */
public final class FoodSafetyService {
 private FoodSafetyService(){}
 public record Food(String id,String name,Set<String> allergens,Set<String> dietTags){}
 public static List<Food> safeAlternatives(List<Food> catalogue,Set<String> childAllergies,Set<String> allergicPreferences,String dietType){
  Set<String> blocked=new HashSet<>();if(childAllergies!=null)blocked.addAll(childAllergies);if(allergicPreferences!=null)blocked.addAll(allergicPreferences);
  return catalogue.stream().filter(f->f.allergens()==null||f.allergens().stream().noneMatch(blocked::contains))
   .filter(f->dietType==null||dietType.isBlank()||f.dietTags()==null||f.dietTags().contains(dietType)).toList();
 }
}