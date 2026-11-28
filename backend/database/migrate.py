from sqlalchemy import inspect, text

from database.connection import Base
import database.models  # noqa: F401  (registers every table on Base)

# Columns added after the first release. create_all() only creates missing tables, never missing
# columns, so existing databases (SQLite or Postgres) get them added here, idempotently.
_NEW_COLUMNS = {
    "problems": [
        ("companies", "VARCHAR DEFAULT '[]'"),
        ("status", "VARCHAR DEFAULT 'published'"),
        ("collections", "VARCHAR DEFAULT '[]'"),
    ],
}


def ensure_columns(engine) -> None:
    inspector = inspect(engine)
    with engine.begin() as conn:
        for table, columns in _NEW_COLUMNS.items():
            if table not in inspector.get_table_names():
                continue
            existing = {c["name"] for c in inspector.get_columns(table)}
            for name, ddl in columns:
                if name in existing:
                    continue
                # IF NOT EXISTS makes two instances starting together safe on Postgres.
                guard = "IF NOT EXISTS " if engine.dialect.name == "postgresql" else ""
                conn.execute(text(f"ALTER TABLE {table} ADD COLUMN {guard}{name} {ddl}"))


def init_schema(engine) -> None:
    """Create missing tables and add columns introduced after the first release. Safe to call repeatedly."""
    Base.metadata.create_all(bind=engine)
    ensure_columns(engine)
