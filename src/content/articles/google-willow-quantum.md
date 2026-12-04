---
title: "5 分钟对 10 的 25 次方年：谷歌 Willow 的真正突破，其实不是速度"
description: "105 个量子比特的 Willow 用不到 5 分钟跑完随机电路采样，谷歌估算超算需要 10 的 25 次方年。但这个题目本身没有实际用途——同篇论文里更重要的，是纠错第一次跨过了「阈值」。"
category: innovations
tags: ["量子计算", "谷歌", "芯片"]
coverImage: "images/articles/google-willow-quantum.webp"
coverAlt: "谷歌超导量子处理器芯片特写"
imageCredit: "Google / Wikimedia Commons"
imageLicense: "CC BY 3.0"
author: "OpenOMG 编辑部"
sourceName: "Google"
sourceUrl: "https://blog.google/innovation-and-ai/technology/research/google-willow-quantum-chip/"
references:
  - { title: "Google 官方博客：Meet Willow, our state-of-the-art quantum chip", url: "https://blog.google/innovation-and-ai/technology/research/google-willow-quantum-chip/" }
  - { title: "IEEE Spectrum：More Is Better in Error-Resilient Quantum Computer", url: "https://spectrum.ieee.org/quantum-error-correction-2670337688" }
keyPoints:
  - "Willow 有 105 个超导量子比特，2024 年 12 月发表于《自然》"
  - "随机电路采样不到 5 分钟，谷歌估算最快超算需要 10 的 25 次方年"
  - "这个基准任务没有实际用途，10 的 25 次方年也是基于特定假设的估算，同行有过质疑"
  - "真正的突破是纠错跨过阈值：逻辑比特阵列从 3×3 扩到 7×7，规模越大错误率越低"
publishedAt: 2026-11-30
updatedAt: 2026-12-04
verifiedDate: "2026-12-03"
status: published
---

## 那个数字是怎么算出来的

2024 年 12 月，谷歌在《自然》杂志发表论文，并发布了新一代量子芯片 Willow：105 个超导量子比特，在自家位于圣芭芭拉的工厂里制造。让它出圈的是一个基准测试——随机电路采样。Willow 用不到 5 分钟跑完了一次采样，谷歌估算，同样的任务交给当今最快的超级计算机，需要 10 的 25 次方年。这个数字是宇宙年龄（约 138 亿年）的上千万亿倍，写出来是 1 后面跟着 25 个零。

## 先泼一盆冷水

随机电路采样是个「为了难而难」的题目：它专门挑经典计算机最不擅长的事来做，采样结果本身没有任何实际用途，不能拿来算天气、设计药物或者破解什么密码。10 的 25 次方年也是一个估算值，前提是经典计算机只能用最笨的办法硬算；一旦改进经典算法、换个模拟思路，估算就会大幅缩水——2019 年谷歌宣称「量子优越感」时，IBM 就公开质疑过它的对比口径。所以这 5 分钟证明的是「量子硬件在特定题目上越过了经典机器的边界」，而不是「量子计算机已经全面碾压超算」。

## 真正的突破在纠错

行家更看重同一篇论文里的另一件事：纠错。量子比特极其脆弱，环境稍有扰动，计算就出错。理论上，把多个物理比特编成一个「逻辑比特」，规模越大、错误率应该越低，但前提是单个比特的错误率先低于一个临界值——这道坎叫「阈值」，学界追了近 30 年。Willow 把逻辑比特阵列从 3×3 扩大到 5×5，再到 7×7，每扩大一档，错误率大约减半，逻辑比特的寿命甚至超过了单个物理比特。这是第一次有系统在扩大规模的同时把错误压了下去，说明堆比特这条路在原理上走得通了。

## 离能用的量子计算机还远

不过要强调，Willow 编出的逻辑比特还只是个位数，跑的也只是演示性任务。要做有商业价值的计算——比如模拟新材料、优化化工反应——业界普遍认为需要成千上万个高质量逻辑比特，也就是数百万个物理比特，还要在纠错上再翻几道坎，谷歌自己的路线图也是这么排的。Willow 的意义不在于它现在能干什么，而在于它第一次让「规模越大、错得越少」从纸面变成了实测数据。这一步迈过去，剩下的主要是工程量的问题——虽然这个工程量大得惊人。
