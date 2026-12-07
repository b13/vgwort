-- The content of the documentation images. Plain SQL for core tables plus the
-- two columns of this extension. A small site: a home page, an "Articles"
-- section with four articles (three with a pixel code, one still without)
-- and an imprint that is ignored for VG Wort. The codes are invented
-- 32-character hex strings in the format VG Wort uses.
DELETE FROM pages;
DELETE FROM tt_content;
DELETE FROM sys_refindex;

INSERT INTO pages (uid, pid, title, slug, doktype, is_siteroot, hidden, sorting, tstamp, crdate, tx_vgwort_pixel, tx_vgwort_ignore) VALUES
    (1, 0, 'Home', '/', 1, 1, 0, 256, 1767225600, 1767225600, '', 0),
    (2, 1, 'Articles', '/articles', 1, 0, 0, 256, 1767225600, 1767225600, '', 0),
    (3, 2, 'Planning a Site Relaunch', '/articles/planning-a-site-relaunch', 1, 0, 0, 256, 1767225600, 1767225600, '4f8c2a9e1b7d4e3fa6c05d2e9b81f7a3', 0),
    (4, 2, 'Writing for the Web', '/articles/writing-for-the-web', 1, 0, 0, 512, 1767225600, 1767225600, 'b3e17d60a95c4f28813e2cd7f40a96b5', 0),
    (5, 2, 'Accessible Forms in Practice', '/articles/accessible-forms-in-practice', 1, 0, 0, 768, 1767225600, 1767225600, '9d2a64c8e07f4b1593fa8e61c2d5b074', 0),
    (6, 2, 'Choosing a Page Tree Structure', '/articles/choosing-a-page-tree-structure', 1, 0, 0, 1024, 1767225600, 1767225600, '', 0),
    (7, 1, 'Imprint', '/imprint', 1, 0, 0, 512, 1767225600, 1767225600, '', 1);
