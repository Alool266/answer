(function () {
  "use strict";
  var D = window.OBIC_DATA;
  var KEY = "obic-boss-review-v1";
  var LANG_KEY = "obic-boss-review-lang";
  var state = { lang: "ar", answers: {}, savedAt: null };

  var UI = {
    ar: {
      title: "مراجعة معلومات تأسيس الشركات",
      sub: "صفحة خاصة بالمدير — للمراجعة والتعديل",
      docTitle: "مراجعة معلومات تأسيس الشركات — OBIC",
      intro: "تعرض هذه الصفحة كل معلومات «تأسيس شركة» الموجودة حالياً على الموقع. تحت كل بند خانة «التصحيح المطلوب»: اتركها فارغة إذا كان النص صحيحاً، أو اكتب التعديل. تُحفظ إجاباتك تلقائياً في هذا المتصفح، ويمكنك تنزيلها كملف في آخر الصفحة.",
      current: "النص الحالي",
      correction: "التصحيح المطلوب (اختياري)",
      correctionPh: "اكتب التصحيح هنا…",
      newPrice: "السعر الجديد",
      newPricePh: "السعر الجديد إن تغيّر",
      city: "المدينة",
      currentPrice: "الحالي",
      cur: "الحالي",
      note: "ملاحظة",
      notePh: "ملاحظة…",
      responsible: "المسؤول",
      reviewerName: "اسم المراجع",
      reviewerDate: "التاريخ",
      deskOther: "أي شيء آخر يجب أن يحتويه مكتب الشركات",
      deskOtherPh: "اكتب هنا ما تريد إضافته أو تغييره في مكتب الشركات…",
      other: "أي تغييرات أخرى تريدها في صفحة تأسيس الشركات",
      otherPh: "اكتب هنا أي تغييرات أخرى…",
      saveHint: "تُحفظ الإجابات تلقائياً في هذا المتصفح. بعد الانتهاء اضغط «إرسال الإجابات بالبريد» لإرسالها إلى designhasan66@gmail.com.",
      emailSending: "جارٍ الإرسال…",
      emailSent: "تم إرسال الإجابات إلى designhasan66@gmail.com.",
      emailFail: "لم يتم الإرسال. تحقق من الإنترنت وحاول مرة أخرى، أو نزّل الملف.",
      emailBtn: "إرسال الإجابات بالبريد",
      emailSubject: "مراجعة معلومات تأسيس الشركات — إجابات المدير",
      emailIntro: "مرفق ملف الإجابات. إذا لم يُرفق تلقائياً، أرفق الملف الذي تم تنزيله ثم اضغط إرسال.",
      emailAttach: "الملف المنزَّل:",
      dlJson: "تنزيل الإجابات (JSON)",
      dlPrint: "تنزيل نسخة للطباعة",
      print: "طباعة",
      clear: "مسح كل الإجابات",
      clearConfirm: "هل تريد مسح كل الإجابات المحفوظة في هذا المتصفح؟",
      saved: "تم الحفظ",
      notSaved: "لم يتم الحفظ بعد",
      printTitle: "إجابات مراجعة معلومات تأسيس الشركات",
      noAnswer: "—",
      answered: "الإجابات",
      reviewer: "المراجع",
      date: "التاريخ"
    },
    zh: {
      title: "开公司信息审阅",
      sub: "老板专用页面——审阅与修改",
      docTitle: "开公司信息审阅 — OBIC",
      intro: "本页列出网站上目前所有“开公司”信息。每一项下方都有“需要修改”栏：内容正确可留空，需要修改请填写。答案会自动保存在本浏览器中，页面底部可下载为文件。",
      current: "当前内容",
      correction: "需要修改（可选）",
      correctionPh: "在此填写修改内容…",
      newPrice: "新价格",
      newPricePh: "如需调整请填新价格",
      city: "城市",
      currentPrice: "当前",
      cur: "当前",
      note: "备注",
      notePh: "备注…",
      responsible: "负责人",
      reviewerName: "填写人姓名",
      reviewerDate: "日期",
      deskOther: "公司顾问台还应包含的其他内容",
      deskOtherPh: "请填写公司顾问台需要增加或修改的内容…",
      other: "开公司页面的其他修改",
      otherPh: "请填写其他修改…",
      saveHint: "答案会自动保存在本浏览器中。填写完成后请点击“通过邮件发送答案”，答案会发送到 designhasan66@gmail.com。",
      emailSending: "正在发送…",
      emailSent: "答案已发送到 designhasan66@gmail.com。",
      emailFail: "发送失败。请检查网络后重试，或下载文件。",
      emailBtn: "通过邮件发送答案",
      emailSubject: "开公司信息审阅 — 老板的答案",
      emailIntro: "答案文件应作为附件。如果邮件没有自动附上文件，请附上下载的文件，然后点击发送。",
      emailAttach: "已下载的文件：",
      dlJson: "下载答案（JSON）",
      dlPrint: "下载可打印版本",
      print: "打印",
      clear: "清除所有答案",
      clearConfirm: "确定要清除本浏览器中保存的所有答案吗？",
      saved: "已保存",
      notSaved: "尚未保存",
      printTitle: "开公司信息审阅答案",
      noAnswer: "—",
      answered: "答案",
      reviewer: "填写人",
      date: "日期"
    }
  };

  function t(k) { return UI[state.lang][k]; }
  function L(o) { return o ? (o[state.lang] || o.ar || "") : ""; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function val(k) { var v = state.answers[k]; return v == null ? "" : v; }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) { var o = JSON.parse(raw); state.answers = o.answers || {}; state.savedAt = o.savedAt || null; }
      var lg = localStorage.getItem(LANG_KEY);
      if (lg === "zh" || lg === "ar") state.lang = lg;
      var q = new URLSearchParams(location.search).get("lang");
      if (q === "zh" || q === "ar") state.lang = q;
    } catch (e) {}
  }
  function save() {
    state.savedAt = new Date().toISOString();
    try {
      localStorage.setItem(KEY, JSON.stringify({ answers: state.answers, savedAt: state.savedAt }));
      localStorage.setItem(LANG_KEY, state.lang);
    } catch (e) {}
    showStatus();
  }
  function fmtTime(iso) {
    try {
      var d = new Date(iso);
      return d.toLocaleString(state.lang === "ar" ? "ar" : "zh-CN", { hour12: false });
    } catch (e) { return iso; }
  }
  function showStatus() {
    var el = document.getElementById("save-status");
    el.textContent = state.savedAt ? "✓ " + t("saved") + " · " + fmtTime(state.savedAt) : t("notSaved");
  }

  function textarea(key, ph, rows) {
    return '<textarea data-key="' + key + '" rows="' + (rows || 3) + '" placeholder="' + esc(ph) + '">' + esc(val(key)) + "</textarea>";
  }
  function currentBlock(it) {
    var body = "";
    if (it.text) body += "<p>" + esc(L(it.text)) + "</p>";
    if (it.list) body += "<ul>" + L(it.list).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
    return '<div><span class="cur-label">' + esc(t("current")) + '</span><div class="cur">' + body + "</div></div>";
  }
  function itemHtml(it) {
    return '<div class="item"><div><h3>' + esc(L(it.label)) + "</h3>" + currentBlock(it) +
      '</div><div class="ans"><label class="fld" for="f-' + it.id + '">' + esc(t("correction")) + '</label>' +
      '<textarea id="f-' + it.id + '" data-key="fix.' + it.id + '" rows="3" placeholder="' + esc(t("correctionPh")) + '">' + esc(val("fix." + it.id)) + "</textarea></div></div>";
  }

  function secOpen(s) {
    return '<section class="sec" id="sec-' + s.id + '"><h2>' + esc(L(s.title)) + "</h2>" +
      (s.intro ? '<p class="hint">' + esc(L(s.intro)) + "</p>" : "");
  }

  function renderItems(s) {
    return secOpen(s) + s.items.map(itemHtml).join("") + "</section>";
  }

  function renderPrices(s) {
    var h = secOpen(s) + '<div class="table-wrap"><table class="prices"><thead><tr><th>' + esc(t("city")) + "</th>";
    s.cols.forEach(function (c) { h += "<th>" + esc(L(c.label)) + "</th>"; });
    h += "</tr></thead><tbody>";
    s.cities.forEach(function (city) {
      h += '<tr><td class="city" data-label="' + esc(t("city")) + '">' + esc(L(city.name)) + "</td>";
      s.cols.forEach(function (c) {
        var k = "price." + city.id + "." + c.id;
        h += '<td data-label="' + esc(L(c.label)) + '"><div class="pcell"><span class="cur-label">' + esc(t("currentPrice")) + '</span> <span class="curprice">¥' + Number(city[c.id]).toLocaleString("en-US") + "</span></div>" +
          '<input type="text" inputmode="decimal" data-key="' + k + '" value="' + esc(val(k)) + '" placeholder="' + esc(t("newPricePh")) + '" aria-label="' + esc(L(city.name) + " — " + L(c.label) + " — " + t("newPrice")) + '"></td>';
      });
      h += "</tr>";
    });
    h += "</tbody></table></div>";
    h += '<div class="extras">';
    s.extras.forEach(function (x) {
      var k = "price." + x.id;
      h += '<div class="extra"><div><h3>' + esc(L(x.label)) + '</h3><span class="cur-label">' + esc(t("current")) + '</span> <span class="curval">' + esc(L(x.current)) + '</span></div>' +
        '<div><label class="fld">' + esc(t("newPrice")) + '</label><input type="text" data-key="' + k + '" value="' + esc(val(k)) + '" placeholder="' + esc(t("newPricePh")) + '"></div></div>';
    });
    h += "</div>";
    h += '<div class="confirm"><h3>' + esc(L(s.confirm.label)) + "</h3><p>" + esc(L(s.confirm.text)) + "</p>" +
      textarea("price.work-1500-confirm", t("correctionPh"), 2) + "</div></section>";
    return h;
  }

  function renderBranches(s) {
    var h = secOpen(s);
    s.branches.forEach(function (b) {
      h += '<div class="branch"><h3>' + esc(L(b.name)) + '</h3><div><span class="cur-label">' + esc(t("responsible")) + '</span><div class="people">';
      D.staff.forEach(function (p) {
        var k = "branch." + b.id + "." + p.id;
        h += '<label class="person"><input type="checkbox" data-key="' + k + '"' + (val(k) === true ? " checked" : "") + '><span>' + esc(p.name) + '</span><small>' + esc(p.email) + "</small></label>";
      });
      h += '</div></div><div><label class="fld">' + esc(t("note")) + '</label>' + textarea("branch." + b.id + ".note", t("notePh"), 2) + "</div></div>";
    });
    return h + "</section>";
  }

  function renderDesk(s) {
    var h = secOpen(s);
    s.pieces.forEach(function (p, i) {
      var k = "desk." + p.id + ".choice";
      h += '<div class="piece"><h3><span class="num">' + (i + 1) + "</span>" + esc(L(p.label)) + '</h3><div class="choices">';
      s.choices.forEach(function (c) {
        h += '<label class="choice"><input type="radio" name="' + k + '" data-key="' + k + '" value="' + c.id + '"' + (val(k) === c.id ? " checked" : "") + "><span>" + esc(L(c.label)) + "</span></label>";
      });
      h += '</div><label class="fld">' + esc(t("note")) + "</label>" + textarea("desk." + p.id + ".note", t("notePh"), 2) + "</div>";
    });
    h += '<div class="piece"><h3>' + esc(t("deskOther")) + "</h3>" + textarea("desk.other", t("deskOtherPh"), 4) + "</div></section>";
    return h;
  }

  function renderReviewer(s) {
    return secOpen(s) + '<div class="reviewer"><div><label class="fld" for="rv-name">' + esc(t("reviewerName")) + '</label><input id="rv-name" type="text" data-key="reviewer.name" value="' + esc(val("reviewer.name")) + '"></div>' +
      '<div><label class="fld" for="rv-date">' + esc(t("reviewerDate")) + '</label><input id="rv-date" type="text" data-key="reviewer.date" value="' + esc(val("reviewer.date")) + '"></div></div></section>';
  }
  function renderOther(s) {
    return secOpen(s) + textarea("other", t("otherPh"), 5) + "</section>";
  }
  function renderSave(s) {
    return secOpen(s) + '<p class="hint">' + esc(t("saveHint")) + '</p><div class="actions no-print">' +
      '<button type="button" class="btn" data-act="email">' + esc(t("emailBtn")) + "</button>" +
      '<button type="button" class="btn alt" data-act="json">' + esc(t("dlJson")) + "</button>" +
      '<button type="button" class="btn alt" data-act="html">' + esc(t("dlPrint")) + "</button>" +
      '<button type="button" class="btn alt" data-act="print">' + esc(t("print")) + "</button>" +
      '<button type="button" class="btn danger" data-act="clear">' + esc(t("clear")) + '</button></div><p id="email-status" class="hint" aria-live="polite"></p></section>';
  }

  function render() {
    var html = document.documentElement;
    html.lang = state.lang;
    html.dir = state.lang === "ar" ? "rtl" : "ltr";
    document.title = t("docTitle");
    document.getElementById("page-title").textContent = t("title");
    document.getElementById("page-sub").textContent = t("sub");
    Array.prototype.forEach.call(document.querySelectorAll(".lang button"), function (b) {
      b.classList.toggle("active", b.getAttribute("data-lang") === state.lang);
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === state.lang ? "true" : "false");
    });
    document.getElementById("toc").innerHTML = D.sections.map(function (s) {
      return '<a href="#sec-' + s.id + '">' + esc(L(s.title)) + "</a>";
    }).join("");
    var out = '<div class="intro">' + esc(t("intro")) + "</div>";
    D.sections.forEach(function (s) {
      if (s.kind === "items") out += renderItems(s);
      else if (s.kind === "prices") out += renderPrices(s);
      else if (s.kind === "branches") out += renderBranches(s);
      else if (s.kind === "desk") out += renderDesk(s);
      else if (s.kind === "reviewer") out += renderReviewer(s);
      else if (s.kind === "other") out += renderOther(s);
      else if (s.kind === "save") out += renderSave(s);
    });
    document.getElementById("app").innerHTML = out;
    showStatus();
  }

  // ---------- export ----------
  function textOf(it, lang) {
    var prev = state.lang; state.lang = lang;
    var r = it.text ? L(it.text) : "";
    if (it.list) r += (r ? "\n" : "") + L(it.list).map(function (x) { return "• " + x; }).join("\n");
    state.lang = prev;
    return r;
  }
  function buildExport() {
    var a = state.answers;
    var out = {
      page: "OBIC boss review — Open Company",
      savedAt: state.savedAt,
      exportedAt: new Date().toISOString(),
      reviewer: { name: a["reviewer.name"] || "", date: a["reviewer.date"] || "" },
      sections: []
    };
    D.sections.forEach(function (s) {
      if (s.kind === "items") {
        out.sections.push({ id: s.id, title: s.title, items: s.items.map(function (it) {
          return { id: it.id, label: it.label, current: { ar: textOf(it, "ar"), zh: textOf(it, "zh") }, correction: a["fix." + it.id] || "" };
        }) });
      } else if (s.kind === "prices") {
        var rows = [];
        s.cities.forEach(function (city) {
          s.cols.forEach(function (c) {
            rows.push({ city: city.name, fee: c.label, current: city[c.id], currency: "CNY", newPrice: a["price." + city.id + "." + c.id] || "" });
          });
        });
        s.extras.forEach(function (x) { rows.push({ fee: x.label, current: x.current, newPrice: a["price." + x.id] || "" }); });
        out.sections.push({ id: s.id, title: s.title, prices: rows,
          workResidenceConfirm: { question: s.confirm.text, answer: a["price.work-1500-confirm"] || "" } });
      } else if (s.kind === "branches") {
        out.sections.push({ id: s.id, title: s.title, branches: s.branches.map(function (b) {
          return { id: b.id, branch: b.name,
            responsible: D.staff.filter(function (p) { return a["branch." + b.id + "." + p.id] === true; }).map(function (p) { return { email: p.email, name: p.name }; }),
            note: a["branch." + b.id + ".note"] || "" };
        }) });
      } else if (s.kind === "desk") {
        out.sections.push({ id: s.id, title: s.title, pieces: s.pieces.map(function (p) {
          return { id: p.id, label: p.label, choice: a["desk." + p.id + ".choice"] || "", note: a["desk." + p.id + ".note"] || "" };
        }), other: a["desk.other"] || "" });
      } else if (s.kind === "other") {
        out.sections.push({ id: s.id, title: s.title, text: a["other"] || "" });
      }
    });
    return out;
  }


  function plainAnswers() {
    var a = state.answers, lang = state.lang, lines = [];
    function add(x) { lines.push(x); }
    add(t("printTitle"));
    add(t("reviewer") + ": " + (a["reviewer.name"] || t("noAnswer")) + "    " + t("date") + ": " + (a["reviewer.date"] || t("noAnswer")));
    add("");
    D.sections.forEach(function (s) {
      if (s.kind === "items") {
        add(L(s.title));
        s.items.forEach(function (it) {
          var fix = a["fix." + it.id];
          add("- " + L(it.label) + ": " + (fix ? fix : t("noAnswer")));
        });
        add("");
      } else if (s.kind === "prices") {
        add(L(s.title));
        s.cities.forEach(function (city) {
          s.cols.forEach(function (c) {
            var n = a["price." + city.id + "." + c.id];
            if (n) add("- " + L(city.name) + " / " + L(c.label) + ": " + n);
          });
        });
        s.extras.forEach(function (x) {
          var n = a["price." + x.id];
          if (n) add("- " + L(x.label) + ": " + n);
        });
        if (a["price.work-1500-confirm"]) add("- " + a["price.work-1500-confirm"]);
        add("");
      } else if (s.kind === "branches") {
        add(L(s.title));
        s.branches.forEach(function (b) {
          var who = D.staff.filter(function (p) { return a["branch." + b.id + "." + p.id] === true; }).map(function (p) { return p.name; }).join(", ");
          add("- " + L(b.name) + ": " + (who || t("noAnswer")) + (a["branch." + b.id + ".note"] ? " | " + a["branch." + b.id + ".note"] : ""));
        });
        add("");
      } else if (s.kind === "desk") {
        add(L(s.title));
        s.pieces.forEach(function (p) {
          var c = s.choices.filter(function (x) { return x.id === a["desk." + p.id + ".choice"]; })[0];
          add("- " + L(p.label) + ": " + (c ? L(c.label) : t("noAnswer")) + (a["desk." + p.id + ".note"] ? " | " + a["desk." + p.id + ".note"] : ""));
        });
        if (a["desk.other"]) add("- " + a["desk.other"]);
        add("");
      } else if (s.kind === "other") {
        add(L(s.title));
        add(a["other"] || t("noAnswer"));
        add("");
      }
    });
    return lines.join("\n");
  }

  function setEmailStatus(msg) {
    var el = document.getElementById("email-status");
    if (el) el.textContent = msg;
  }

  function emailAnswers() {
    var name = "obic-boss-answers-" + stamp() + ".html";
    var html = printableHtml(true);
    download(name, html, "text/html");
    setEmailStatus(t("emailSending"));
    var payload = {
      accessKey: "5f797842f6f1a2adf0a8286d8756ef587180fa80869d6ac8da384c0b700261e7",
      subject: t("emailSubject"),
      reviewer: state.answers["reviewer.name"] || "",
      date: state.answers["reviewer.date"] || "",
      answers: plainAnswers()
    };
    fetch("https://silentforms.com/api/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload)
    }).then(function (res) { return res.json().then(function (j) { return { ok: res.ok, j: j }; }); })
      .then(function (r) {
        var success = r.ok && r.j && (r.j.success === true || r.j.success === "true");
        setEmailStatus(success ? t("emailSent") : t("emailFail"));
      })
      .catch(function () { setEmailStatus(t("emailFail")); });
  }

  function download(name, content, type) {
    var blob = new Blob([content], { type: type });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url; a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 500);
  }
  function stamp() {
    var d = new Date();
    function p(n) { return (n < 10 ? "0" : "") + n; }
    return d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + "-" + p(d.getHours()) + p(d.getMinutes());
  }


  function summaryHtml() {
    var a = state.answers, lang = state.lang, rows = [];
    function row(label, value) {
      if (!value) return;
      rows.push('<tr><th>' + esc(label) + '</th><td class="pa-ans">' + esc(value) + "</td></tr>");
    }
    D.sections.forEach(function (s) {
      if (s.kind === "items") {
        s.items.forEach(function (it) { row(L(s.title) + " — " + L(it.label), a["fix." + it.id]); });
      } else if (s.kind === "prices") {
        s.cities.forEach(function (city) {
          s.cols.forEach(function (c) { row(L(city.name) + " — " + L(c.label), a["price." + city.id + "." + c.id]); });
        });
        s.extras.forEach(function (x) { row(L(x.label), a["price." + x.id]); });
        row(L(s.confirm.label), a["price.work-1500-confirm"]);
      } else if (s.kind === "branches") {
        s.branches.forEach(function (b) {
          var who = D.staff.filter(function (p) { return a["branch." + b.id + "." + p.id] === true; }).map(function (p) { return p.name + " (" + p.email + ")"; }).join(lang === "ar" ? "، " : "、");
          var note = a["branch." + b.id + ".note"] || "";
          if (who || note) row(L(b.name), [who, note].filter(Boolean).join(" — "));
        });
      } else if (s.kind === "desk") {
        s.pieces.forEach(function (p) {
          var c = s.choices.filter(function (x) { return x.id === a["desk." + p.id + ".choice"]; })[0];
          var note = a["desk." + p.id + ".note"] || "";
          if (c || note) row(L(p.label), [c ? L(c.label) : "", note].filter(Boolean).join(" — "));
        });
        row(t("deskOther"), a["desk.other"]);
      } else if (s.kind === "other") {
        row(L(s.title), a["other"]);
      }
    });
    var title = lang === "zh" ? "老板填写的内容" : "ما كتبه المدير";
    var empty = lang === "zh" ? "老板还没有填写修改。" : "لم يكتب المدير أي تعديل بعد.";
    if (!rows.length) return '<section class="pa-sum"><h2>' + esc(title) + "</h2><p>" + esc(empty) + "</p></section>";
    return '<section class="pa-sum"><h2>' + esc(title) + '</h2><table><tbody>' + rows.join("") + "</tbody></table></section>";
  }

  function printableHtml(standalone) {
    var a = state.answers, lang = state.lang;
    function ans(v) { return v ? '<div class="pa-ans">' + esc(v) + "</div>" : '<div class="pa-empty">' + esc(t("noAnswer")) + "</div>"; }
    var h = "<h1>" + esc(t("printTitle")) + "</h1>";
    h += "<p>" + esc(t("reviewer")) + ": " + esc(a["reviewer.name"] || t("noAnswer")) + " · " + esc(t("date")) + ": " + esc(a["reviewer.date"] || t("noAnswer")) + "</p>";
    h += summaryHtml();
    D.sections.forEach(function (s) {
      if (s.kind === "items") {
        h += "<h2>" + esc(L(s.title)) + "</h2>";
        s.items.forEach(function (it) {
          h += '<div class="pa-item"><strong>' + esc(L(it.label)) + '</strong><div class="pa-cur">' + esc(textOf(it, lang)).replace(/\n/g, "<br>") + "</div><div>" + esc(t("correction")) + ":</div>" + ans(a["fix." + it.id]) + "</div>";
        });
      } else if (s.kind === "prices") {
        h += "<h2>" + esc(L(s.title)) + '</h2><table><thead><tr><th>' + esc(t("city")) + "</th>";
        s.cols.forEach(function (c) { h += "<th>" + esc(L(c.label)) + "</th>"; });
        h += "</tr></thead><tbody>";
        s.cities.forEach(function (city) {
          h += "<tr><td>" + esc(L(city.name)) + "</td>";
          s.cols.forEach(function (c) {
            var n = a["price." + city.id + "." + c.id];
            h += '<td><span dir="ltr">¥' + Number(city[c.id]).toLocaleString("en-US") + "</span>" + (n ? '<div class="pa-ans">→ ' + esc(n) + "</div>" : "") + "</td>";
          });
          h += "</tr>";
        });
        h += "</tbody></table>";
        s.extras.forEach(function (x) {
          h += '<div class="pa-item"><strong>' + esc(L(x.label)) + '</strong><div class="pa-cur">' + esc(L(x.current)) + "</div><div>" + esc(t("newPrice")) + ":</div>" + ans(a["price." + x.id]) + "</div>";
        });
        h += '<div class="pa-item"><strong>' + esc(L(s.confirm.label)) + '</strong><div class="pa-cur">' + esc(L(s.confirm.text)) + "</div>" + ans(a["price.work-1500-confirm"]) + "</div>";
      } else if (s.kind === "branches") {
        h += "<h2>" + esc(L(s.title)) + "</h2>";
        s.branches.forEach(function (b) {
          var who = D.staff.filter(function (p) { return a["branch." + b.id + "." + p.id] === true; }).map(function (p) { return p.name + " (" + p.email + ")"; }).join(lang === "ar" ? "، " : "、");
          h += '<div class="pa-item"><strong>' + esc(L(b.name)) + "</strong><div>" + esc(t("responsible")) + ": " + esc(who || t("noAnswer")) + "</div>" + (a["branch." + b.id + ".note"] ? '<div class="pa-ans">' + esc(t("note")) + ": " + esc(a["branch." + b.id + ".note"]) + "</div>" : "") + "</div>";
        });
      } else if (s.kind === "desk") {
        h += "<h2>" + esc(L(s.title)) + "</h2>";
        s.pieces.forEach(function (p) {
          var c = s.choices.filter(function (x) { return x.id === a["desk." + p.id + ".choice"]; })[0];
          h += '<div class="pa-item"><strong>' + esc(L(p.label)) + '</strong><div class="pa-ans">' + esc(c ? L(c.label) : t("noAnswer")) + "</div>" + (a["desk." + p.id + ".note"] ? '<div class="pa-ans">' + esc(t("note")) + ": " + esc(a["desk." + p.id + ".note"]) + "</div>" : "") + "</div>";
        });
        h += '<div class="pa-item"><strong>' + esc(t("deskOther")) + "</strong>" + ans(a["desk.other"]) + "</div>";
      } else if (s.kind === "other") {
        h += "<h2>" + esc(L(s.title)) + "</h2>" + ans(a["other"]);
      }
    });
    if (!standalone) return h;
    var css = "body{font-family:'Segoe UI',Tahoma,'PingFang SC','Microsoft YaHei',Arial,sans-serif;max-width:1000px;margin:24px auto;padding:0 16px;color:#0b1f3a;line-height:1.6}h2{border-bottom:2px solid #1a6dff;padding-bottom:4px;margin-top:24px}table{border-collapse:collapse;width:100%}th,td{border:1px solid #c9d4e6;padding:6px;text-align:start}th{background:#eaf2ff}.pa-sum{background:#f4f8ff;border:1px solid #c9d4e6;border-radius:14px;padding:8px 16px 16px;margin:16px 0 28px}.pa-sum h2{margin-top:8px}.pa-sum th{width:38%;text-align:start;background:#eaf2ff}.pa-item{margin:8px 0;padding:6px 0;border-top:1px dashed #ccc}.pa-cur{color:#475569;white-space:pre-wrap}.pa-ans{font-weight:600;white-space:pre-wrap}.pa-empty{color:#94a3b8}";
    return '<!DOCTYPE html><html lang="' + lang + '" dir="' + (lang === "ar" ? "rtl" : "ltr") + '"><head><meta charset="utf-8"><title>' + esc(t("printTitle")) + "</title><style>" + css + "</style></head><body>" + h + "</body></html>";
  }

  document.addEventListener("input", function (e) {
    var el = e.target, k = el.getAttribute && el.getAttribute("data-key");
    if (!k) return;
    if (el.type === "checkbox") state.answers[k] = el.checked;
    else if (el.type === "radio") { if (el.checked) state.answers[k] = el.value; }
    else state.answers[k] = el.value;
    save();
  });
  document.addEventListener("change", function (e) {
    var el = e.target, k = el.getAttribute && el.getAttribute("data-key");
    if (!k) return;
    if (el.type === "checkbox") state.answers[k] = el.checked;
    else if (el.type === "radio" && el.checked) state.answers[k] = el.value;
    save();
  });
  document.addEventListener("click", function (e) {
    var lb = e.target.closest && e.target.closest(".lang button");
    if (lb) { state.lang = lb.getAttribute("data-lang"); try { localStorage.setItem(LANG_KEY, state.lang); } catch (x) {} render(); return; }
    var b = e.target.closest && e.target.closest("[data-act]");
    if (!b) return;
    var act = b.getAttribute("data-act");
    if (act === "email") emailAnswers();
    else if (act === "json") download("obic-boss-review-" + stamp() + ".json", JSON.stringify(buildExport(), null, 2), "application/json");
    else if (act === "html") download("obic-boss-review-" + stamp() + ".html", printableHtml(true), "text/html");
    else if (act === "print") { document.getElementById("print-area").innerHTML = printableHtml(false); window.print(); }
    else if (act === "clear" && window.confirm(t("clearConfirm"))) { state.answers = {}; state.savedAt = null; try { localStorage.removeItem(KEY); } catch (x) {} render(); }
  });

  load();
  render();
})();
