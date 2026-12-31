#include "spare_core.h"
#include "quickjs.h"
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
typedef struct Msg { struct Msg* next; char text[1]; } Msg;
struct SpareCore { JSRuntime* rt; JSContext* cx; JSValue host, receive; Msg *first, *last, *shown; char error[2048]; };

static void keep_error(SpareCore* c, char* out, size_t size) {
  JSValue e = JS_GetException(c->cx); const char* s = JS_ToCString(c->cx, e); JSValue st = JS_GetPropertyStr(c->cx, e, "stack"); const char* t = JS_IsString(st) ? JS_ToCString(c->cx, st) : NULL;
  snprintf(out, size, "%s\n%s", s ? s : "unknown error", t ? t : "");
  if (s) JS_FreeCString(c->cx, s);
  if (t) JS_FreeCString(c->cx, t);
  JS_FreeValue(c->cx, st); JS_FreeValue(c->cx, e);
}
static JSValue on_post(JSContext* cx, JSValueConst self, int n, JSValueConst* a) {
  SpareCore* c = (SpareCore*)JS_GetContextOpaque(cx); size_t len; const char* s = n > 0 ? JS_ToCStringLen(cx, &len, a[0]) : NULL; Msg* m; (void)self;
  if (!s) return JS_EXCEPTION;
  m = (Msg*)malloc(sizeof(Msg) + len);
  if (m) { m->next = NULL; memcpy(m->text, s, len + 1); if (c->last) c->last->next = m; else c->first = m; c->last = m; }
  JS_FreeCString(cx, s); return JS_UNDEFINED;
}
// The story runs on promises: keep going until it is waiting for an answer
static int settle(SpareCore* c) { JSContext* cx; int r; while ((r = JS_ExecutePendingJob(c->rt, &cx)) > 0) {} if (r < 0) { keep_error(c, c->error, sizeof c->error); return 0; } return 1; }

SpareCore* spare_open(const char* script, size_t length, char* err, size_t err_size) {
  SpareCore* c = (SpareCore*)calloc(1, sizeof *c); JSValue g, r, lib, create, post; char* src;
  if (!c) return NULL;
  c->rt = JS_NewRuntime(); JS_SetMaxStackSize(c->rt, 0); JS_SetMemoryLimit(c->rt, (size_t)512 << 20); c->cx = JS_NewContext(c->rt); JS_SetContextOpaque(c->cx, c); c->host = c->receive = JS_UNDEFINED;
  src = (char*)malloc(length + 1); memcpy(src, script, length); src[length] = 0;
  r = JS_Eval(c->cx, src, length, "spareberth.js", JS_EVAL_TYPE_GLOBAL); free(src);
  if (JS_IsException(r)) goto bad;
  JS_FreeValue(c->cx, r);
  g = JS_GetGlobalObject(c->cx); lib = JS_GetPropertyStr(c->cx, g, "SpareBerth"); create = JS_GetPropertyStr(c->cx, lib, "create"); post = JS_NewCFunction(c->cx, on_post, "post", 1);
  c->host = JS_Call(c->cx, create, JS_UNDEFINED, 1, (JSValueConst*)&post);
  JS_FreeValue(c->cx, post); JS_FreeValue(c->cx, create); JS_FreeValue(c->cx, lib); JS_FreeValue(c->cx, g);
  if (JS_IsException(c->host)) { c->host = JS_UNDEFINED; goto bad; }
  c->receive = JS_GetPropertyStr(c->cx, c->host, "receive"); return c;
bad:
  if (err && err_size) keep_error(c, err, err_size);
  spare_close(c); return NULL;
}
int spare_send(SpareCore* c, const char* json) {
  JSValue a = JS_NewString(c->cx, json), r = JS_Call(c->cx, c->receive, c->host, 1, (JSValueConst*)&a); int ok = 1;
  c->error[0] = 0; JS_FreeValue(c->cx, a);
  if (JS_IsException(r)) { keep_error(c, c->error, sizeof c->error); ok = 0; }
  JS_FreeValue(c->cx, r); return settle(c) && ok;
}
const char* spare_next(SpareCore* c) {
  Msg* m = c->first; free(c->shown); c->shown = NULL; if (!m) return NULL;
  c->first = m->next; if (!c->first) c->last = NULL; c->shown = m; return m->text;
}
char* spare_save(SpareCore* c) {
  JSValue f = JS_GetPropertyStr(c->cx, c->host, "save"), r = JS_Call(c->cx, f, c->host, 0, NULL); const char* s; char* o = NULL; JS_FreeValue(c->cx, f);
  if (JS_IsException(r)) { keep_error(c, c->error, sizeof c->error); return NULL; }
  s = JS_ToCString(c->cx, r); if (s) { size_t n = strlen(s) + 1; o = (char*)malloc(n); if (o) memcpy(o, s, n); JS_FreeCString(c->cx, s); } JS_FreeValue(c->cx, r); return o;
}
void spare_free(char* s) { free(s); }
const char* spare_error(SpareCore* c) { return c->error; }
void spare_close(SpareCore* c) {
  Msg* m; if (!c) return; for (m = c->first; m;) { Msg* n = m->next; free(m); m = n; } free(c->shown);
  JS_FreeValue(c->cx, c->receive); JS_FreeValue(c->cx, c->host); JS_FreeContext(c->cx); JS_FreeRuntime(c->rt); free(c);
}
