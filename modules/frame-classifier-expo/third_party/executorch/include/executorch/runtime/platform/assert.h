#pragma once

#include <cassert>

// Simple assert macro for ExecuTorch compatibility
#define ET_CHECK_MSG(cond, msg) assert(cond && msg)
#define ET_CHECK(cond) assert(cond)
