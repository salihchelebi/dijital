---
name: Schema naming rule
description: DB table and column names must be ASCII camelCase only, no Turkish characters.
---

## Rule
All `mysqlTable()` name strings and column name strings must be pure ASCII camelCase.

**Why:** MySQL and the drizzle ORM layer have issues with Turkish-specific characters (ş, ğ, ı, ö, ü, ç) in identifiers depending on collation. The project spec explicitly states: "Veritabanı tablo ve sütun adlarında Türkçe noktalı karakter kullanma."

**How to apply:** Even if the domain concept uses Turkish naming (e.g. saticilar), the table name in code must be the ASCII equivalent: `sellers`. Same for columns: `isVerified` not `isDogrulandi`.
