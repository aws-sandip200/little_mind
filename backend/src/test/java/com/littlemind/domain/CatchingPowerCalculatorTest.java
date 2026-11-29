package com.littlemind.domain;
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;
class CatchingPowerCalculatorTest {
 @Test void appliesWeights(){assertEquals(100,CatchingPowerCalculator.calculate(100,100,100));assertEquals(40,CatchingPowerCalculator.calculate(100,0,0));}
}