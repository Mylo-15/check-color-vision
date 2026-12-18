# Check Color Vision · 色觉观察与模拟

一套中文对话式 Agent Skill，配有可以独立打开的网页。让助手带你逐张看图，区分“图片打不开”和“图里看不出数字”，把不确定的回答保留到复盘时。

A Chinese-language Agent Skill for guided color observations, with a standalone browser notebook, offline color exercises and three color vision simulations. For education only.

## 快速体验

**只用浏览器**　下载 [ColorVision.html](assets/ColorVision.html) 后用现代浏览器打开。无需账号、服务器或构建工具。试试“找不同色”，再到“三类模拟”调整滑块，开启斜纹观察额外线索如何帮助区分颜色。

**使用对话助手**　下载仓库，将含 [SKILL.md](SKILL.md)、`agents/` 和 `assets/` 的目录命名为 `check-color-vision`，放入支持 Agent Skills 的客户端所使用的技能目录。请保留相对路径。若客户端支持直接读取本地文件，也可让它读取 `SKILL.md` 并按步骤引导。

> 请用 $check-color-vision 每次带我看三张图，等我回答后再继续。图片没显示和看不出数字请分开记。

## 可以做什么

| 项目 | 使用方式 |
| --- | --- |
| 红绿读图笔记 | 按石原 38 版原版编号记录。首组 10 张，可选再看 15 张。支持跳过、不确定、更正和复制。 |
| 蓝黄与图形 | 了解红绿读图没有覆盖的方向。提供第三方 C 形缺口、图形和色相排列项目入口。 |
| 找不同色 | 6 组配色，共 12 道随机位置练习。可以选“分不清”。 |
| 三类模拟 | 比较红型、绿型和蓝黄型模型，每种含 11 个强度位置。可为相邻色块添加纹理。 |

记录时可用自己有权使用的相应版本图册，也可逐张打开外部参考图。不同版本的编号不能混用。页面本身不会给出个人医学分型、等级或通过率。

## 隐私和边界

- 网页不需要相机、麦克风或账户，没有分析脚本和后台。答题保存在当前页面内存。主动复制后，系统剪贴板可能留有副本。
- 访问外部链接时，第三方网站会收到常规浏览器请求。网页不会把答案写进请求。把内容发到对话助手时，由该服务按自身规则处理。请勿在公开 Issue 里提交个人病史、图册扫描件或真实答题记录。
- 本项目用于科普与记录，未经临床验证。设备、照明、滤镜和既往熟悉度都会影响观察。滑块表示模型参数。请勿据此诊断、判断用药或决定驾驶、就业和入学资格。
- 突然发生视觉改变、突然视力下降或剧烈眼痛时请立即寻求急诊帮助。需要正式色觉检查可咨询眼科。参见 [NHS](https://www.nhs.uk/conditions/vision-loss/) 和 [美国国家眼科研究所](https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/color-blindness/testing-color-vision-deficiency)。

## 素材与参考

- 图版参考 [Martin Krzywinski 整理的 Ishihara 38 版资料](https://mk.bcgsc.ca/ishihara-tests-for-colour-deficiency/plates.mhtml)。原站包含答案，建议体验后再读。项目不附带、缓存或自动抓取第三方图版。原站链接可能变化，素材权利归相应权利人。
- 模拟依据 [Machado、Oliveira 和 Fernandes 的研究](https://doi.org/10.1109/TVCG.2009.113)。色值由 sRGB 转为线性 RGB，经矩阵变换并裁剪后再转回 sRGB。模型只提供近似视觉演示。
- 系数来自 [Colorspacious](https://github.com/njsmith/colorspacious/blob/master/colorspacious/cvd.py)。其 MIT 版权和许可声明随单文件网页保留，见 [第三方声明](THIRD_PARTY_NOTICES.md)。外部站点独立运营，本项目与其没有隶属关系。

## 本地验证

在仓库根目录用 Node.js 18 或更新版本运行 `node tests/check-page.cjs`。测试使用模拟页面对象和虚构数据，覆盖读图顺序、漏答、修改、复制、练习和模拟参数。它不验证医学准确性或外部网站可用性。
