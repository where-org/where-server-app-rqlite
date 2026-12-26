import { DataApiClient } from 'rqlite-js';

const app = async (config, where, dep) => {

  const { common } = where;

  const { sql } = where.app,
        { status } = where.define;

  const credential = await config.requestStaticCredential(),
        { hosts, username, password } = credential;

  const client = new DataApiClient(hosts, {
    ...(username ? { authentication: { username, password } } : {}),
  });

  const escape = {

    key: (key) => {
      const escapeKey = String(key).replace(/`/g, '``');
      return `\`${escapeKey}\``;
    },

    value: (value) => {
      if (common.util.date.isDate(value)) {
        const dateValue = common.util.date.string(value);
        return `'${dateValue}'`;
      }

      if (typeof value !== 'string') {
        return String(value);
      }

      const escapeValue = value.replace(/'/g, "''");
      return `'${escapeValue}'`;
    },

  };

  const check = (results) => {

    if (results.hasError()) {
      const err = results.getFirstError();
      ;;; where.log({ error: err.message });
      throw new where.ServerException(status.code404.number, err.message);
    }

    return results;

  };

  const run = async (q) => {

    ;;; where.log({ q });

    const results = check(await client.execute(q)),
          res = results.get(0);

    if (res.getRowsAffected() === 0) {
      throw new where.ServerException(status.code404.number);
    }

    return { changes: res.getRowsAffected(), lastInsertRowid: res.getLastInsertId() };

  };

  const app = {

    get: async (ref, scope, condition) => {

      const q = sql.select(scope, condition, escape);

      ;;; where.log({ q });

      const results = check(await client.query(q));

      // a result without rows has no columns
      return results.getResults().filter((v) => v.toColumnsArray().length).map((v) => v.toObject());

    },

    post: async (ref, scope, data) => {
      const res = await run(sql.insert(scope, data, escape));
      return [res];
    },

    put: async (ref, scope, data, condition) => {
      const res = await run(sql.update(scope, data, condition, escape));
      return [res];
    },

    delete: async (ref, scope, condition) => {
      const res = await run(sql.delete(scope, condition, escape));
      return [res];
    },

  };

  return app;

}

export { app };
