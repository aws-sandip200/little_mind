package com.littlemind.domain;
import static org.junit.jupiter.api.Assertions.*;
import java.util.List;
import org.junit.jupiter.api.Test;
class DevelopmentIndexCalculatorTest {
 @Test void mapsMinimumAndMaximum(){assertEquals(0,DevelopmentIndexCalculator.calculate(List.of(1,1),List.of(1.0,1.0)));assertEquals(100,DevelopmentIndexCalculator.calculate(List.of(4,4),List.of(1.0,1.0)));}
 @Test void rejectsInvalidScore(){assertThrows(IllegalArgumentException.class,()->DevelopmentIndexCalculator.calculate(List.of(5),List.of(1.0)));}
 @Test void usesSupportiveBand(){assertEquals("Blooming",DevelopmentIndexCalculator.band(62));}
}