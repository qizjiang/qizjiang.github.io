---
title: 差分测速为什么会抖？
description: 关节匀速转动，算出的速度却忽高忽低。拖动采样间隔，看看误差怎样被放大。
date: 2026-12-23
draft: true
tags: [运动控制, 信号处理]
cover: /images/signal.webp
example: true
---

假设一个关节以 **0.5 rad/s** 的恒定速度转动。每隔 10 毫秒读一次角度，真实角度应该增加 0.005 rad。可如果相邻两次读数一个偏低、一个偏高，各差了 0.001 rad，测得的增量就成了 0.007 rad。除以 0.01 秒，得到的速度是 **0.7 rad/s**。

下一次误差方向反过来，结果又变成了 **0.3 rad/s**。关节始终匀速，速度曲线却在上下跳。

## 动手调一下采样间隔

下面用一组模拟读数做个实验。每次测量的角度误差在正负 0.001 rad 之间交替，蓝线是差分计算的速度，虚线是真实速度。试着把采样间隔从 10 毫秒调到 5 毫秒。

<figure id="velocity-demo">
  <label for="interval">采样间隔 <output id="period" for="interval">10 ms</output></label>
  <input type="range" min="4" max="40" step="1" value="10" id="interval" />
  <svg viewBox="0 0 480 192" role="img" aria-label="蓝色折线在真实速度 0.5 rad/s 上下交替">
    <g fill="currentColor" font-size="13">
      <text x="8" y="14">rad/s</text><text x="12" y="35">1.0</text>
      <text x="12" y="99">0.5</text><text x="12" y="163">0.0</text>
      <text x="423" y="187">采样点</text>
    </g>
    <path d="M46 30 V158 H464" stroke="currentColor" opacity=".4" fill="none" />
    <path d="M46 94 H464" stroke="currentColor" stroke-dasharray="6 5" fill="none" />
    <polyline id="measured" points="46,68.4 84,119.6 122,68.4 160,119.6 198,68.4 236,119.6 274,68.4 312,119.6 350,68.4 388,119.6 426,68.4 464,119.6" stroke="var(--accent)" stroke-width="3" fill="none" stroke-linejoin="round" />
  </svg>
  <figcaption aria-live="polite">差分速度在 <output id="bounds">0.30 至 0.70</output> rad/s 之间交替。</figcaption>
</figure>
<script src="/velocity.js" defer></script>

## 误差是怎么放大的

用 $q_k$ 表示第 $k$ 次采样时的真实角度，$e_k$ 表示读数误差，$\Delta t$ 表示两次采样的间隔，单位为秒。把两次读数相减后除以时间，就能把速度估计拆成两项。

$$
\hat v_k =
\frac{q_k-q_{k-1}}{\Delta t}
+
\frac{e_k-e_{k-1}}{\Delta t}
$$

第一项是这段时间里的平均角速度，第二项是误差带来的偏差。这个例子里，相邻两次误差之差的绝对值固定为 0.002 rad。间隔减半，偏差就会翻倍。

## 用几行代码复现

```python
dt = 0.01  # 秒
q = [0.5 * k * dt for k in range(6)]
measured = [x + (-1) ** (k + 1) * 0.001 for k, x in enumerate(q)]
velocity = [(b - a) / dt for a, b in zip(measured, measured[1:])]
print([round(v, 2) for v in velocity])
# [0.7, 0.3, 0.7, 0.3, 0.7]
```

这里特意让误差交替变化，便于看清差分的作用。实际读数中，如果两次误差完全相同，做差时它们就会相消。判断速度波动的来源时，可以把原始角度、相邻角度之差和时间间隔放在一起看。
