import { useEffect, useRef } from "react";

type Props = {
  calLink: string;
};

/**
 * Integration point for Cal.com. Mount this only when `isBookingConfigured`
 * is true. The loader matches Cal.com's embed snippet: calls are queued
 * until `embed.js` loads, then drawn into `#booking-calendar`.
 */
export default function BookingEmbed({ calLink }: Props) {
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    const origin = "https://app.cal.com";
    const src = `${origin}/embed/embed.js`;
    const link = JSON.stringify(calLink);

    const script = document.createElement("script");
    script.dataset.calEmbed = "true";
    script.text = `(function (C, A, L) {
      var p = function (a, ar) { a.q.push(ar); };
      var d = C.document;
      C.Cal = C.Cal || function () {
        var cal = C.Cal;
        var ar = arguments;
        if (!cal.loaded) {
          cal.ns = {};
          cal.q = cal.q || [];
          var s = d.createElement("script");
          s.src = A;
          d.head.appendChild(s);
          cal.loaded = true;
        }
        if (ar[0] === L) {
          var api = function () { p(api, arguments); };
          var namespace = ar[1];
          api.q = api.q || [];
          if (typeof namespace === "string") {
            cal.ns[namespace] = cal.ns[namespace] || api;
            p(cal.ns[namespace], ar);
            p(cal, ["initNamespace", namespace]);
          } else {
            p(cal, ar);
          }
          return;
        }
        p(cal, ar);
      };
    })(window, ${JSON.stringify(src)}, "init");
    Cal("init", { origin: ${JSON.stringify(origin)} });
    Cal("inline", {
      elementOrSelector: "#booking-calendar",
      calLink: ${link},
      layout: "month_view",
      config: { theme: "light" }
    });`;
    document.body.appendChild(script);
  }, [calLink]);

  return <div id="booking-calendar" className="booking-calendar" />;
}
