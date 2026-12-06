import type { NextRequest } from "next/server"

export function proxy(_request: NextRequest) {
  void _request
}
