# Privacy and Consent

**Do not put the pixel behind a consent banner without checking whether you
have to.** A pixel that only renders after someone clicks "accept" counts a
fraction of the accesses, and the counts are what the whole thing is for.

## What VG Wort Says

VG Wort states its own position in the *Teilnahmebedingungen für das Online
Meldesystem T.O.M.*, section 5—July 2026 edition, checked 17 September 2026:

> Klarstellend möchten wir Sie darauf hinweisen, dass im Rahmen der
> METIS-Zugriffszählung keine personenbezogenen Daten verarbeitet werden. Vor
> diesem Hintergrund finden die Regelungen der Datenschutzgrundverordnung (DSGVO)
> und des Bundesdatenschutzgesetzes (BDSG) keine Anwendung auf die
> METIS-Zugriffszählung.
>
> Zudem unterliegt die METIS-Zugriffszählung – einschließlich des dort verwendete
> Session-Cookies – nach unserer Rechtsauffassung auch nicht dem
> Einwilligungsbedürfnis nach § 25 Abs. 1 Telekommunikation-Digitale-Dienste-
> Datenschutz-Gesetz (TDDDG).

That is VG Wort's reading, not ours and not legal advice—the decision belongs to
whoever answers for privacy on your site. What it does mean is that treating the
pixel as ordinary consent-gated tracking is a choice with a price, not the
obvious default.

## Your Privacy Policy

The same document offers a ready-made passage for your privacy policy, headed
*Cookies und Meldungen zu Zugriffszahlen*, which explains the pixel, the client
ID, and the session cookie. Take it from the current *Teilnahmebedingungen*
rather than from here, so you quote the version that is in force—and check the
edition date while you are there, because this chapter was written against the
one named above.

## Facts for Your Processor List

- The counting is carried out for VG Wort by **Fifty5Blue Deutschland GmbH,
  Saarbrücken**.
- The visitor's browser requests the pixel from `met.vgwort.de`, and VG Wort
  sets a **session cookie** there so the same reader is not counted twice
  within one browser session.
- The extension itself sets no cookie, stores nothing about visitors, and sends
  nothing to b13. The only value it stores is the pixel code per page, which is
  public by design.
