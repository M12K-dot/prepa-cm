-- Incidents pendant une épreuve (collage, copie, sortie d'onglet, capture d'écran), pour l'admin.
ALTER TABLE "MockAttempt" ADD COLUMN "integrity" JSONB;
