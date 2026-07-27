// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.theflashbacksonline.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.theflashbacksonline.com/","title_tag":"Weddings Birmingham & Live Wedding Band | Flashbacks Show Band","meta_description":"Book Flashbacks Show Band for weddings in Birmingham, Nashville, and North Alabama. Classic rock, Motown, and dance hits to keep your guests on the floor."},{"page_url":"https://www.theflashbacksonline.com/copy-of-weddings-1","title_tag":"Live Wedding Band & Event Entertainment Tennessee | Flashbacks","meta_description":"Versatile live band for weddings, corporate events, and festivals across North Alabama, Birmingham, and Nashville. High-energy dance music for any celebration."},{"page_url":"https://www.theflashbacksonline.com/weddings","title_tag":"Weddings Birmingham & Live Wedding Band | Flashbacks Show Band","meta_description":"Elevate your wedding with Flashbacks Show Band. Motown, pop, rock, and Top 40 hits for packed dance floors in Birmingham, Nashville, and North Alabama."},{"page_url":"https://www.theflashbacksonline.com/corporate-events","title_tag":"Corporate Events Nashville & Dance Band Nashville | Flashbacks","meta_description":"Flashbacks Show Band provides high-energy live music for corporate events, parties, and fundraisers in Nashville and North Alabama with fun crowd interaction."},{"page_url":"https://www.theflashbacksonline.com/festivals","title_tag":"Festival Entertainment Alabama & Classic Rock Band Huntsville","meta_description":"Book Flashbacks Show Band for festival entertainment in Alabama and across the Southeast. Classic rock and Motown favorites that keep all ages dancing."},{"page_url":"https://www.theflashbacksonline.com/about-the-band","title_tag":"Motown Music North Alabama & Live Music Decatur | Flashbacks","meta_description":"Flashbacks Show Band is a premier cover band from North Alabama, serving Huntsville, Decatur, Nashville, and beyond with full-service live event production."},{"page_url":"https://www.theflashbacksonline.com/gallery","title_tag":"Live Wedding Band & Dance Band Nashville | Flashbacks Gallery","meta_description":"View photos and videos of Flashbacks Show Band in action. See our high-energy live wedding band and dance band performances across Nashville and North Alabama."}],"keywords":["Weddings Birmingham","Live Wedding Band","Corporate Events Nashville","Flashbacks Show Band","Festival Entertainment Alabama","Classic Rock Band Huntsville","Motown Music North Alabama","Event Entertainment Tennessee","Dance Band Nashville","Live Music Decatur"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "MusicGroup",
  "@id": "https://www.theflashbacksonline.com/#musicgroup",
  "name": "The Flashbacks Show Band",
  "url": "https://www.theflashbacksonline.com/",
  "description": "The Flashbacks Show Band is a premier event and live performance cover band based in North Alabama (Huntsville, AL), providing electrifying live entertainment for weddings, corporate events, festivals, private parties, and special occasions across Alabama, Tennessee, Georgia, Mississippi, and the Nashville metro area.",
  "image": [
    "https://static.wixstatic.com/media/6ce02d_dff1e2ce51df4710910340b9e62efa43~mv2.jpg/v1/fill/w_288,h_216,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/6ce02d_dff1e2ce51df4710910340b9e62efa43~mv2.jpg",
    "https://static.wixstatic.com/media/6ce02d_a64ae5b836674050bb176699ceede2ad~mv2.png/v1/fill/w_244,h_244,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/6ce02d_a64ae5b836674050bb176699ceede2ad~mv2.png",
    "https://static.wixstatic.com/media/6ce02d_11032c4a26f342e7b1b0dfde26acb266~mv2.png/v1/fill/w_244,h_244,al_c,lg_1,q_85,enc_avif,quality_auto/6ce02d_11032c4a26f342e7b1b0dfde26acb266~mv2.png",
    "https://static.wixstatic.com/media/6ce02d_7bd2f2aed7bd41eea49c41c2a4503121~mv2.png/v1/fill/w_217,h_217,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/6ce02d_7bd2f2aed7bd41eea49c41c2a4503121~mv2.png",
    "https://static.wixstatic.com/media/6ce02d_2ff3fd41bcc14159b3524d2f8302b19f~mv2.png/v1/fill/w_212,h_217,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/6ce02d_2ff3fd41bcc14159b3524d2f8302b19f~mv2.png",
    "https://static.wixstatic.com/media/6ce02d_08826430920f46eb9e3b6ea661ce1742~mv2.png/v1/fill/w_197,h_197,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/6ce02d_08826430920f46eb9e3b6ea661ce1742~mv2.png",
    "https://static.wixstatic.com/media/6ce02d_9c11220b5d304a059fd509f37ddbace5~mv2.png/v1/fill/w_197,h_197,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/6ce02d_9c11220b5d304a059fd509f37ddbace5~mv2.png",
    "https://static.wixstatic.com/media/6ce02d_7840d295682044ab8de33da73dee1b87~mv2.png/v1/fill/w_197,h_197,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/6ce02d_7840d295682044ab8de33da73dee1b87~mv2.png",
    "https://static.wixstatic.com/media/6ce02d_525e241f03784f5d95e3c00e276a2bb1~mv2.jpg/v1/fill/w_197,h_197,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/6ce02d_525e241f03784f5d95e3c00e276a2bb1~mv2.jpg",
    "https://static.wixstatic.com/media/6ce02d_92bfeb43bd4e4d75845a1ea087b2c024~mv2.png/v1/fill/w_197,h_197,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/6ce02d_92bfeb43bd4e4d75845a1ea087b2c024~mv2.png",
    "https://static.wixstatic.com/media/6ce02d_8be016cbe8d34bc7a97579d9bdd6c9d7~mv2.png/v1/fill/w_197,h_197,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/6ce02d_8be016cbe8d34bc7a97579d9bdd6c9d7~mv2.png",
    "https://static.wixstatic.com/media/6ce02d_dff1e2ce51df4710910340b9e62efa43~mv2.jpg/v1/fit/w_781,h_586,q_90,enc_avif,quality_auto/6ce02d_dff1e2ce51df4710910340b9e62efa43~mv2.jpg",
    "https://static.wixstatic.com/media/6ce02d_398ec0d26c0d40e98ae39c12f744749e~mv2.png/v1/fit/w_781,h_586,q_90,enc_avif,quality_auto/6ce02d_398ec0d26c0d40e98ae39c12f744749e~mv2.png",
    "https://static.wixstatic.com/media/6ce02d_c1e8658b35004a2ea36a01c2ee5ffc0e~mv2.png/v1/fit/w_781,h_586,q_90,enc_avif,quality_auto/6ce02d_c1e8658b35004a2ea36a01c2ee5ffc0e~mv2.png",
    "https://static.wixstatic.com/media/6ce02d_4d31d944a1844d3bb4734962ed7fcefa~mv2.png/v1/fit/w_781,h_586,q_90,enc_avif,quality_auto/6ce02d_4d31d944a1844d3bb4734962ed7fcefa~mv2.png",
    "https://static.wixstatic.com/media/6ce02d_a6d2cd19b7d8454fb6e1c19bce2cff3b~mv2.png/v1/fill/w_2500,h_1651,al_c/6ce02d_a6d2cd19b7d8454fb6e1c19bce2cff3b~mv2.png"
  ],
  "sameAs": [
    "https://www.theflashbacksonline.com/quality_auto/23fd2a2be53141ed810f4d3dcdcd01fa.png",
    "https://www.theflashbacksonline.com/quality_auto/81af6121f84c41a5b4391d7d37fce12a.png"
  ],
  "areaServed": [
    {
      "@type": "City",
      "name": "Huntsville, AL"
    },
    {
      "@type": "City",
      "name": "Madison, AL"
    },
    {
      "@type": "City",
      "name": "Decatur, AL"
    },
    {
      "@type": "City",
      "name": "Athens, AL"
    },
    {
      "@type": "City",
      "name": "Florence, AL"
    },
    {
      "@type": "City",
      "name": "Nashville, TN"
    },
    {
      "@type": "City",
      "name": "Murfreesboro, TN"
    },
    {
      "@type": "City",
      "name": "Franklin, TN"
    },
    {
      "@type": "State",
      "name": "Alabama"
    },
    {
      "@type": "State",
      "name": "Tennessee"
    },
    {
      "@type": "State",
      "name": "Georgia"
    },
    {
      "@type": "State",
      "name": "Mississippi"
    }
  ],
  "foundingLocation": {
    "@type": "Place",
    "name": "Huntsville, AL"
  },
  "brand": {
    "@type": "Brand",
    "name": "The Flashbacks",
    "url": "https://www.theflashbacksonline.com/"
  },
  "telephone": "+1-256-777-5302",
  "email": "mailto:theflashbacksshowband@gmail.com",
  "offers": [
    {
      "@type": "Offer",
      "name": "Wedding Band Live Performance",
      "description": "High-energy live band entertainment for weddings, including a diverse repertoire of classic rock, Motown, rock and roll, country, pop, disco, and Top 40 hits."
    },
    {
      "@type": "Offer",
      "name": "Corporate Event Live Entertainment",
      "description": "Professional live music and stage entertainment for corporate events, company parties, university events, and fundraisers, featuring music and humorous stage banter."
    },
    {
      "@type": "Offer",
      "name": "Festival Live Performance",
      "description": "Unforgettable festival performances across the southeast with an engaging show and wide-ranging setlist from classic rock to Motown."
    }
  ],
  "makesOffer": [
    {
      "@type": "Service",
      "name": "Wedding Band Services",
      "serviceType": "Live wedding band entertainment",
      "areaServed": [
        {
          "@type": "City",
          "name": "Huntsville, AL"
        },
        {
          "@type": "City",
          "name": "Birmingham, AL"
        },
        {
          "@type": "City",
          "name": "Nashville, TN"
        }
      ],
      "provider": {
        "@id": "https://www.theflashbacksonline.com/#musicgroup"
      }
    },
    {
      "@type": "Service",
      "name": "Corporate Event Band Services",
      "serviceType": "Live band for corporate events and company parties",
      "areaServed": [
        {
          "@type": "City",
          "name": "Huntsville, AL"
        },
        {
          "@type": "City",
          "name": "Birmingham, AL"
        },
        {
          "@type": "City",
          "name": "Nashville, TN"
        }
      ],
      "provider": {
        "@id": "https://www.theflashbacksonline.com/#musicgroup"
      }
    },
    {
      "@type": "Service",
      "name": "Festival Band Services",
      "serviceType": "Live band entertainment for festivals",
      "areaServed": [
        {
          "@type": "State",
          "name": "Alabama"
        },
        {
          "@type": "State",
          "name": "Tennessee"
        },
        {
          "@type": "State",
          "name": "Georgia"
        },
        {
          "@type": "State",
          "name": "Mississippi"
        }
      ],
      "provider": {
        "@id": "https://www.theflashbacksonline.com/#musicgroup"
      }
    }
  ],
  "knowsAbout": [
    "wedding band",
    "corporate event band",
    "festival band",
    "live cover band",
    "Motown music",
    "classic rock",
    "rock and roll",
    "country music",
    "pop music",
    "Top 40 hits",
    "event entertainment",
    "party band"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "Bookings and Customer Service",
    "telephone": "+1-256-777-5302",
    "email": "mailto:theflashbacksshowband@gmail.com",
    "availableLanguage": [
      "en"
    ]
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
