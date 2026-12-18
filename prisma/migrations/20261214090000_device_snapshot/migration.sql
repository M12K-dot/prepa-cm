-- Relevés d'appareil avec accord facultatif de l'utilisateur.
ALTER TABLE "User" ADD COLUMN "deviceOptIn" BOOLEAN NOT NULL DEFAULT false;

CREATE TABLE "DeviceSnapshot" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "brand" TEXT,
    "model" TEXT,
    "os" TEXT,
    "browser" TEXT,
    "deviceType" TEXT,
    "screen" TEXT,
    "language" TEXT,
    "timezone" TEXT,
    "connection" TEXT,
    "country" TEXT,
    "region" TEXT,
    "city" TEXT,
    "lat" DOUBLE PRECISION,
    "lng" DOUBLE PRECISION,
    CONSTRAINT "DeviceSnapshot_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "DeviceSnapshot_userId_createdAt_idx" ON "DeviceSnapshot"("userId", "createdAt");
CREATE INDEX "DeviceSnapshot_createdAt_idx" ON "DeviceSnapshot"("createdAt");
ALTER TABLE "DeviceSnapshot" ADD CONSTRAINT "DeviceSnapshot_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;