// Plays the whole game through the C library alone, the way Unreal will. CMakeLists.txt builds it
#include "spare_core.h"
#include <chrono>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <fstream>
#include <map>
#include <sstream>
#include <string>
using namespace std;
// Just enough reading of JSON for a test; Unreal has its own
static string field(const string& s, const string& k, size_t from = 0) { size_t p = s.find("\"" + k + "\":", from); if (p == string::npos) return ""; p += k.size() + 3; if (s[p] == '"') { string o; for (++p; s[p] != '"'; ++p) { if (s[p] == '\\') ++p; o += s[p]; } return o; } size_t e = s.find_first_of(",}]", p); return s.substr(p, e - p); }
static int count(const string& s, const string& what, size_t a, size_t b) { int n = 0; for (size_t p = a; (p = s.find(what, p)) != string::npos && p < b; p += what.size()) n++; return n; }
int main(int argc, char** argv) {
  ifstream f(argv[1], ios::binary); stringstream b; b << f.rdbuf(); string js = b.str(); char err[4096] = ""; int seed = argc > 2 ? atoi(argv[2]) : 1; long cap = argc > 3 ? atol(argv[3]) : 60000; srand(seed);
  auto t0 = chrono::steady_clock::now(); auto ms = [&] { return chrono::duration<double, milli>(chrono::steady_clock::now() - t0).count(); };
  SpareCore* c = spare_open(js.data(), js.size(), err, sizeof err); if (!c) { printf("could not open: %s\n", err); return 1; } printf("opened in %.0f ms\n", ms());
  if (!spare_send(c, ("{\"t\":\"begin\",\"seed\":" + to_string(seed) + ",\"hero\":{\"name\":\"Ada\",\"look\":\"pilot-f\",\"origin\":\"station\",\"background\":\"medic\",\"cls\":\"marshal\",\"path\":null}}").c_str())) printf("begin: %s\n", spare_error(c));
  map<string, int> kinds; long n = 0; int faults = 0; double worst = 0; string last; bool ended = false; map<string,int> been;
  for (const char* m; n < cap && !ended && (m = spare_next(c));) {
    string s = m; n++; string t = field(s, "t"); kinds[t]++;
    if (t == "fault" || t == "refused") { faults++; printf("%.300s\n", m); } if (t == "the-end") { ended = true; break; }
    size_t rp = s.rfind("\"reply\":"); string reply = rp == string::npos || rp < s.size() - 24 ? "" : field(s, "reply", rp); if (reply.empty()) continue;
    string v = "{}";
    if (t == "choice") { size_t o = s.find("\"options\":"); int k = count(s, "{\"id\":", o, s.size()); v = "{\"index\":" + to_string(rand() % 4 == 0 ? k - 1 : rand() % max(1, k)) + "}"; }
    else if (t == "turn") v = "{\"do\":\"auto\"}";
    else if (t == "chart") { string w; size_t p = s.find("\"worlds\":"); while ((p = s.find("{\"id\":", p)) != string::npos) { size_t e = s.find('}', p); string q = s.substr(p, e - p + 1); if (field(q, "shut") == "false" && field(q, "here") == "false" && field(q, "state") != "done") w = field(q, "id"); p = e; } v = w.empty() ? "{\"id\":null}" : "{\"id\":\"" + w + "\"}"; }
    else if (t == "walk") { static int k = 0; if (++k % 4 == 0) v = "{\"do\":\"rest\",\"full\":true}"; else { size_t p = s.find("\"spots\":"), z = s.find("\"people\":", p); string best, main_; int low = 1 << 30; while ((p = s.find("{\"id\":", p)) != string::npos && p < z) { size_t e = s.find('}', p); string q = s.substr(p, e - p + 1), id = field(q, "id"); int seen = been[field(s, "place") + id] * 4 + rand() % 4; if (field(q, "kind") == "main") main_ = id; if (seen < low) { low = seen; best = id; } p = e; } if (!main_.empty() && rand() % 5 < 3) best = main_; been[field(s, "place") + best]++; v = "{\"go\":\"" + best + "\"}"; } }
    double a = ms(); if (!spare_send(c, ("{\"t\":\"answer\",\"reply\":" + reply + ",\"value\":" + v + "}").c_str())) { faults++; printf("threw: %s\n", spare_error(c)); } double d = ms() - a; if (d > worst) { worst = d; last = t; }
  }
  char* save = spare_save(c); printf("%s after %ld messages in %.1f s; slowest answer %.0f ms (%s); save %zu bytes; faults %d\n", ended ? "THE END" : "stopped", n, ms() / 1000, worst, last.c_str(), save ? strlen(save) : 0, faults);
  for (auto& k : kinds) printf("%s %d  ", k.first.c_str(), k.second); puts("");
  if (save) { SpareCore* d = spare_open(js.data(), js.size(), err, sizeof err); string esc; for (char* p = save; *p; ++p) { if (*p == '"' || *p == '\\') esc += '\\'; esc += *p; } int ok = d && spare_send(d, ("{\"t\":\"load\",\"data\":\"" + esc + "\"}").c_str()); const char* m = d ? spare_next(d) : nullptr; printf("loading that save: %s %.80s\n", ok && m ? "ok" : "FAILED", m ? m : ""); if (!ok || !m) faults++; spare_close(d); spare_free(save); }
  spare_close(c); return faults ? 1 : 0;
}
