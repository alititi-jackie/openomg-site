---
title: "人形机器人如何保持平衡？从「零力矩点」到全身控制"
description: "走路对人类是本能，对机器人却是最难的课题之一：双足行走本质上是不断向前摔倒又及时接住自己。这篇文章拆解机器人保持平衡的三层技术。"
category: innovations
tags: ["机器人", "人形机器人", "AI"]
coverImage: "images/articles/humanoid-robot-balance.webp"
coverAlt: "正在站立的人形机器人 SURENA III"
imageCredit: "CAST / Wikimedia Commons"
imageLicense: "CC BY-SA 4.0"
author: "OpenOMG 编辑部"
sourceName: "Boston Dynamics"
sourceUrl: "https://bostondynamics.com/"
references:
  - { title: "Wikipedia：Humanoid robot", url: "https://en.wikipedia.org/wiki/Humanoid_robot" }
  - { title: "Boston Dynamics：Atlas", url: "https://bostondynamics.com/products/atlas/" }
keyPoints:
  - "双足行走是动态平衡：机器人必须时刻计算重心与支撑面的关系"
  - "经典方法靠零力矩点（ZMP）和倒立摆模型规划步态"
  - "新一代机器人用全身控制与强化学习，被推搡时能像人一样垫步恢复"
  - "脚底力传感器、IMU 与关节扭矩感知共同构成机器人的「平衡感」"
publishedAt: 2026-11-24
updatedAt: 2026-12-04
verifiedDate: "2026-12-03"
status: published
---

## 走路 = 受控的摔倒

人走路时，身体大部分时间只有一只脚着地，重心不断移出支撑面——本质上是向前摔倒，再用下一步接住自己。婴儿要练一年才能走稳，机器人工程师为同样的事已经忙了半个世纪。

## 第一层：算准重心

经典方法是「零力矩点」（ZMP）：把机器人受到的重力和惯性力合成，只要合成力的作用点落在脚掌支撑范围内，机器人就不会翻倒。工程师用倒立摆模型近似全身质量，提前规划每一步的落点和重心轨迹。早年的 ASIMO 走得稳重缓慢，靠的就是这套方法——代价是对地面平整度要求很高。

## 第二层：全身一起帮忙

真人被推一把时，会摆臂、扭腰、垫步、多走两步——全身都在参与平衡。新一代人形机器人（如电动版 Atlas、特斯拉 Optimus、宇树 H1）采用全身控制（whole-body control）：每秒钟成百上千次地求解全身关节该出多少力，让脚掌、手臂、躯干协同。脚底的六维力传感器、骨盆里的惯性测量单元（IMU）和每个关节的扭矩感知，共同构成了机器人的「前庭系统」。

## 第三层：在虚拟世界里摔一亿次

强化学习改变了游戏规则：机器人在仿真环境里以数千倍速度试错，摔倒几百万次后，自己悟出行走与恢复策略，再迁移到真机上。这就是为什么近几年的演示里，机器人被踹一脚能踉跄两步站稳，甚至直接翻滚起身——不是编好的动作，而是练出来的反应。

> 平衡只是入场券。接下来机器人要学的，是在不平整的工地、楼梯和人群中，边走边干活。
