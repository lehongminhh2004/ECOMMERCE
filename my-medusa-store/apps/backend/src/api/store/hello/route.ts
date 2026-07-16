import type {
  MedusaRequest,
  MedusaResponse,
} from "@medusajs/framework"
import { helloWorldWorkflow } from "../../../workflows/hello-world"

export async function GET(
  req: MedusaRequest,
  res: MedusaResponse
) {
  // Lấy parameter name từ URL, mặc định là "User" nếu không truyền
  const name = (req.query.name as string) || "User"

  const { result } = await helloWorldWorkflow(req.scope)
    .run({
      input: {
        name: name,
      },
    })

  res.send(result)
}
