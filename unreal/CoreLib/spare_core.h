// The Spare Berth's story and rules, as a plain C library. No Unreal in here, so it can be built and tested anywhere.
// Load the script, send messages in, and poll messages out. Every message is JSON (see core/PROTOCOL.md). Use it from one thread.
#pragma once
#include <stddef.h>
#ifdef __cplusplus
extern "C" {
#endif
typedef struct SpareCore SpareCore;
// script: the whole of spareberth.js, which tools/core.mjs makes. On failure returns NULL and writes why into err.
SpareCore* spare_open(const char* script, size_t length, char* err, size_t err_size);
// Send one message in, for example {"t":"begin","seed":1,"hero":{...}}. Returns 1 if it went in, 0 if the script threw (see spare_error).
int spare_send(SpareCore*, const char* json);
// The next message out, or NULL when there are none waiting. Good until the next call to spare_next or spare_close.
const char* spare_next(SpareCore*);
// The whole story so far as text, to put in a saved game. Free it with spare_free.
char* spare_save(SpareCore*);
void spare_free(char*);
const char* spare_error(SpareCore*);
void spare_close(SpareCore*);
#ifdef __cplusplus
}
#endif
