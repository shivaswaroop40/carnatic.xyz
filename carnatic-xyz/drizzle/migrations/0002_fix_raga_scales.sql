-- Correct the janya raga scales: add swara variants (R2, G3, ...) and octave marks,
-- fix wrong parent melakartas, and clear placeholder time-of-day and rasa values.
-- An apostrophe after a swara marks the upper octave; a comma marks the lower one.

UPDATE ragas SET melakarta = 'Kharaharapriya', arohanam = 'S G2 M1 P N2 S''', avarohanam = 'S'' N2 D2 P M1 G2 R2 S', description = 'Janya of Kharaharapriya.' WHERE slug = 'abheri';
UPDATE ragas SET melakarta = 'Kharaharapriya', arohanam = 'S R2 G2 M1 D2 S''', avarohanam = 'S'' D2 M1 G2 R2 S', description = 'Janya of Kharaharapriya.' WHERE slug = 'abhogi';
UPDATE ragas SET melakarta = 'Natabhairavi', arohanam = 'S G2 R2 G2 M1 P D2 P S''', avarohanam = 'S'' N2 D2 P M1 G2 R2 S', description = 'Janya of Natabhairavi.' WHERE slug = 'anandabhairavi';
UPDATE ragas SET melakarta = 'Dheerasankarabharanam', arohanam = 'S R2 M1 P D2 S''', avarohanam = 'S'' N3 D2 P M1 G3 R2 S', description = 'Janya of Dheerasankarabharanam.' WHERE slug = 'arabhi';
UPDATE ragas SET melakarta = 'Dheerasankarabharanam', arohanam = 'S R2 M1 P N3 S''', avarohanam = 'S'' N3 D2 P M1 P G3 R2 S', description = 'Janya of Dheerasankarabharanam.' WHERE slug = 'atana';
UPDATE ragas SET melakarta = 'Dheerasankarabharanam', arohanam = 'S G3 M1 P N3 S''', avarohanam = 'S'' N3 D2 P M1 G3 R2 S', description = 'Janya of Dheerasankarabharanam.' WHERE slug = 'behag';
UPDATE ragas SET melakarta = 'Natabhairavi', arohanam = 'S R2 G2 M1 P D2 N2 S''', avarohanam = 'S'' N2 D1 P M1 G2 R2 S', description = 'Janya of Natabhairavi.' WHERE slug = 'bhairavi';
UPDATE ragas SET melakarta = 'Dheerasankarabharanam', arohanam = 'S R2 G3 P D2 S''', avarohanam = 'S'' N3 D2 P M1 G3 R2 S', description = 'Janya of Dheerasankarabharanam.' WHERE slug = 'bilahari';
UPDATE ragas SET melakarta = 'Harikambhoji', arohanam = 'D2, S R2 G3 M1 P D2 N2', avarohanam = 'N2 D2 P M1 G3 R2 S N2, D2, P, D2, S', description = 'Janya of Harikambhoji.' WHERE slug = 'chenchurutti';
UPDATE ragas SET melakarta = 'Kharaharapriya', arohanam = 'S R2 M1 P D2 N2 S''', avarohanam = 'R2'' S'' N2 S'' D2 P M1 R2 G2 G2 R2 S', description = 'Janya of Kharaharapriya.' WHERE slug = 'darbar';
UPDATE ragas SET melakarta = 'Dheerasankarabharanam', arohanam = 'S R2 M1 P D2 S''', avarohanam = 'S'' N3 D2 P M1 G3 R2 S', description = 'Janya of Dheerasankarabharanam.' WHERE slug = 'devagandhari';
UPDATE ragas SET melakarta = 'Natabhairavi', arohanam = 'S G2 M1 D1 N2 S''', avarohanam = 'S'' N2 D1 M1 G2 S', description = 'Janya of Natabhairavi.' WHERE slug = 'hindolam';
UPDATE ragas SET melakarta = 'Dheerasankarabharanam', arohanam = 'S R2 M1 D2 N3 G3 P S''', avarohanam = 'S'' N3 D2 P M1 G3 R2 S', description = 'Janya of Dheerasankarabharanam.' WHERE slug = 'kadanakuthuhalam';
UPDATE ragas SET melakarta = 'Mechakalyani', arohanam = 'S R2 G3 M2 P D2 N3 S''', avarohanam = 'S'' N3 D2 P M2 G3 R2 S', description = 'The 65th melakarta, Mechakalyani, under the name in everyday use.' WHERE slug = 'kalyani';
UPDATE ragas SET melakarta = 'Harikambhoji', arohanam = 'S R2 G3 M1 P D2 S''', avarohanam = 'S'' N2 D2 P M1 G3 R2 S', description = 'Janya of Harikambhoji.' WHERE slug = 'kambhoji';
UPDATE ragas SET melakarta = 'Harikambhoji', arohanam = 'S R2 M1 P N2 S''', avarohanam = 'S'' N2 D2 P M1 G3 R2 S', description = 'Janya of Harikambhoji.' WHERE slug = 'kedaragaula';
UPDATE ragas SET melakarta = 'Kharaharapriya', arohanam = 'S R2 M1 P N2 S''', avarohanam = 'S'' N2 P M1 R2 S', description = 'Janya of Kharaharapriya.' WHERE slug = 'madhyamavati';
UPDATE ragas SET melakarta = 'Harikambhoji', arohanam = 'S R2 G3 P D2 S''', avarohanam = 'S'' D2 P G3 R2 S', description = 'Janya of Harikambhoji.' WHERE slug = 'mohanam';
UPDATE ragas SET melakarta = 'Chalanata', arohanam = 'S R3 G3 M1 P D3 N3 S''', avarohanam = 'S'' N3 P M1 R3 S', description = 'Janya of Chalanata.' WHERE slug = 'nata';
UPDATE ragas SET melakarta = 'Kharaharapriya', arohanam = 'S R2 M1 P D2 N2 D2 P S''', avarohanam = 'S'' N2 D2 P M1 R2 G2 R2 S', description = 'Janya of Kharaharapriya.' WHERE slug = 'nayaki';
UPDATE ragas SET melakarta = 'Hanumatodi', arohanam = 'N2, S R1 G2 M1 P D1 N2', avarohanam = 'N2 D1 P M1 G2 R1 S N2,', description = 'Janya of Hanumatodi.' WHERE slug = 'punnagavarali';
UPDATE ragas SET melakarta = 'Kharaharapriya', arohanam = 'S G2 R2 G2 M1 N2 D2 M1 N2 N2 S''', avarohanam = 'S'' N2 D2 M1 G2 M1 P M1 G2 R2 S', description = 'Janya of Kharaharapriya.' WHERE slug = 'reetigowla';
UPDATE ragas SET melakarta = 'Harikambhoji', arohanam = 'S R2 G3 M1 P M1 D2 N2 S''', avarohanam = 'S'' N2 D2 P M1 G3 M1 R2 G3 R2 S', description = 'Janya of Harikambhoji.' WHERE slug = 'sahana';
UPDATE ragas SET melakarta = 'Mechakalyani', arohanam = 'S P M2 P D2 N3 S''', avarohanam = 'S'' N3 D2 P M2 R2 G3 M1 R2 S', description = 'Janya of Mechakalyani.' WHERE slug = 'saranga';
UPDATE ragas SET melakarta = 'Mayamalavagowla', arohanam = 'S R1 M1 P D1 S''', avarohanam = 'S'' N3 D1 P M1 G3 R1 S', description = 'Janya of Mayamalavagowla.' WHERE slug = 'saveri';
UPDATE ragas SET melakarta = 'Dheerasankarabharanam', arohanam = 'S R2 G3 M1 P D2 N3 S''', avarohanam = 'S'' N3 D2 P M1 G3 R2 S', description = 'The 29th melakarta, Dheerasankarabharanam, under the name in everyday use.' WHERE slug = 'shankarabharanam';
UPDATE ragas SET melakarta = 'Kharaharapriya', arohanam = 'S R2 M1 P N2 S''', avarohanam = 'S'' N2 P M1 R2 G2 R2 S', description = 'Janya of Kharaharapriya.' WHERE slug = 'shri';
UPDATE ragas SET melakarta = 'Kharaharapriya', arohanam = 'S R2 G2 M1 D2 N2 S''', avarohanam = 'S'' N2 D2 M1 G2 R2 S', description = 'Janya of Kharaharapriya.' WHERE slug = 'shriranjani';
UPDATE ragas SET melakarta = 'Hanumatodi', arohanam = 'S R1 G2 M1 P D1 N2 S''', avarohanam = 'S'' N2 D1 P M1 G2 R1 S', description = 'The 8th melakarta, Hanumatodi, under the name in everyday use.' WHERE slug = 'todi';
UPDATE ragas SET melakarta = 'Suryakantam', arohanam = 'S M1 G3 M1 D2 N3 S''', avarohanam = 'S'' N3 D2 M1 G3 R1 S', description = 'Janya of Suryakantam.' WHERE slug = 'vasanta';
UPDATE ragas SET melakarta = 'Harikambhoji', arohanam = 'S R2 M1 P D2 S''', avarohanam = 'S'' N2 D2 P M1 G3 R2 S', description = 'Janya of Harikambhoji.' WHERE slug = 'yadukulakambhoji';

-- Every raga was seeded with the same placeholder values.
UPDATE ragas SET prahar = NULL WHERE prahar = 'evening';
UPDATE ragas SET rasa = NULL WHERE rasa = 'various';

-- Endaro Mahanubhavulu is in Sri ragam.
UPDATE compositions SET raga_id = (SELECT id FROM ragas WHERE slug = 'shri') WHERE slug = 'endaro-mahanubhavulu' AND EXISTS (SELECT 1 FROM ragas WHERE slug = 'shri');
