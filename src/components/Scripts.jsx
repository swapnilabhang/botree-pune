"use client";

import { useEffect } from "react";
import chrome from "@/scripts/chrome";
import script from "@/scripts/script";
import contact from "@/scripts/contact";
import caseStudy from "@/scripts/case";
import workDetail from "@/scripts/work-detail";
import demos from "@/scripts/demos";
import fx from "@/scripts/fx";

const scripts = { chrome, script, contact, case: caseStudy, "work-detail": workDetail, demos, fx };

// Links <a> aahet (full page load), mhanun pratyek page var scripts ekdach chaltat.
// Flag mule React dev mode madhe double run hot nahi.
let started = false;

export default function Scripts({ names }) {
  useEffect(() => {
    if (started) return;
    started = true;
    // work-data scripts madhe import hota, vegla run karaychi garaj nahi
    names.forEach((name) => scripts[name]?.());
  }, [names]);
  return null;
}
