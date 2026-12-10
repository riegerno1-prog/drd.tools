(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  function setOpen(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    nav.classList.toggle("is-open", open);
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });

    document.addEventListener("click", function (event) {
      if (!nav.classList.contains("is-open")) return;
      if (nav.contains(event.target) || toggle.contains(event.target)) return;
      setOpen(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape") return;
      if (toggle.getAttribute("aria-expanded") !== "true") return;
      setOpen(false);
      toggle.focus();
    });

    window.addEventListener("resize", function () {
      if (window.matchMedia("(min-width: 641px)").matches) setOpen(false);
    });
  }

  var form = document.getElementById("kontakt-form");
  if (!form) return;

  var status = document.getElementById("form-status");
  var fields = {
    name: document.getElementById("name"),
    email: document.getElementById("email"),
    message: document.getElementById("nachricht")
  };

  function setError(input, message) {
    var err = document.getElementById(input.id + "-error");
    if (message) {
      input.setAttribute("aria-invalid", "true");
      if (err) err.textContent = message;
    } else {
      input.removeAttribute("aria-invalid");
      if (err) err.textContent = "";
    }
  }

  function oneLine(value) {
    return value.replace(/[\r\n\t]+/g, " ").trim();
  }

  function validEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var name = oneLine(fields.name.value);
    var email = oneLine(fields.email.value);
    var message = fields.message.value.replace(/\r\n/g, "\n").trim();
    var ok = true;

    if (name.length < 2) {
      setError(fields.name, "Bitte einen Namen angeben.");
      ok = false;
    } else {
      setError(fields.name, "");
    }

    if (!validEmail(email)) {
      setError(fields.email, "Bitte eine gültige E-Mail-Adresse angeben.");
      ok = false;
    } else {
      setError(fields.email, "");
    }

    if (!message) {
      setError(fields.message, "Bitte eine Nachricht schreiben.");
      ok = false;
    } else {
      setError(fields.message, "");
    }

    if (!ok) {
      var firstInvalid = form.querySelector("[aria-invalid='true']");
      if (firstInvalid) firstInvalid.focus();
      if (status) status.textContent = "Bitte die markierten Felder prüfen.";
      return;
    }

    var subject = "Anfrage über die Website";
    var body = "Name: " + name + "\nE-Mail: " + email + "\n\n" + message + "\n";
    var href = "mailto:muster@example.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);

    if (href.length > 1900) {
      if (status) {
        status.textContent = "Die Nachricht ist zu lang für einen E-Mail-Link. Bitte kürzen oder direkt an muster@example.com schreiben.";
      }
      return;
    }

    if (status) {
      status.textContent = "Das E-Mail-Programm sollte sich öffnen. Wenn nicht, schreiben Sie an muster@example.com. Es wird nichts gespeichert.";
    }
    window.location.href = href;
  });
})();
