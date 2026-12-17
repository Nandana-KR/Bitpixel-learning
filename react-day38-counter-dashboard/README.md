# Day 38 – React Counter Dashboard

A React and TypeScript dashboard with two independent counters. Each counter has increment, decrement, and reset buttons. Each card displays the value of its matching counter.

## What I practiced

- Using `useState` to manage two separate counter values.
- Lifting state into `App` so each `Counter` and its matching `Card` can share a value.
- Reusing the same `Counter` component with a different value and setter.
- Practicing prop drilling by passing `count` from `App` through `Card` to `InnerCard`.