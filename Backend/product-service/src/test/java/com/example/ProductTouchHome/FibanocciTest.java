package com.example.ProductTouchHome;

import org.junit.jupiter.api.Test;

import java.util.LinkedList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;

class FibonacciTest {

    private List<Integer> fibonacci = new LinkedList<>();

    @Test
    void test_fibonacci() {
        int n = 7;

        generateFibonacci(n);

        List<Integer> expectedList = List.of(0,1,1,2,3,5,8);
        assertEquals(expectedList, fibonacci);
        fibonacci.clear();
    }

    @Test
    void test_Fibonacci_withZeroAsInput() {
        int n = 0;
        generateFibonacci(n);

        List<Integer> expectedList = List.of();

        assertEquals(expectedList, fibonacci);
        fibonacci.clear();
    }

    @Test
    void test_NegativeFibonacci() {
        int n = -1;

        generateFibonacci(n);

        List<Integer> expectedList = List.of();
        assertEquals(expectedList, fibonacci);
        fibonacci.clear();
    }

    @Test
    void test_Fibonacci_withOneAsInput() {
        int n = 1;
        generateFibonacci(n);

        List<Integer> expectedList = List.of(0);

        assertEquals(expectedList, fibonacci);
        fibonacci.clear();
    }

    @Test
    void test_Fibonacci_withTwoAsInput() {
        int n = 2;
        generateFibonacci(n);

        List<Integer> expectedList = List.of(0, 1);

        assertEquals(expectedList, fibonacci);
        fibonacci.clear();
    }


    private void generateFibonacci(int n) {
        int n1=0,n2=1,fib=0;
        if (n<=0) return;
        if(n==1){
        fibonacci.add(n1);}
        else if(n==2) {
            fibonacci.add(n1);
            fibonacci.add(n2);
        }
        else {
            fibonacci.add(n1);
            fibonacci.add(n2);
            for (int i = 2; i < n; i++) {
                fib = n1 + n2;
                n1 = n2;
                n2 = fib;

                fibonacci.add(fib);
            }
        }

    }
}