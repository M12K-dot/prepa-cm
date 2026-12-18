-- Catalogue étendu d'après le répertoire des épreuves : primaire (CEP) et enseignement technique.
ALTER TYPE "ExamTrack" ADD VALUE IF NOT EXISTS 'PRIMAIRE' BEFORE 'CLASSE';
ALTER TYPE "ExamTrack" ADD VALUE IF NOT EXISTS 'TECHNIQUE' AFTER 'GCE_A';
