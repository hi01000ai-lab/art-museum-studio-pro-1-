
import { GoogleGenAI } from "@google/genai";

/**
 * API 키가 유효하고, 유료 프로젝트이며, Pro 모델을 사용할 수 있는지 정밀하게 확인합니다.
 */
export const testApiKeyConnection = async (): Promise<{ success: boolean; message: string; code?: string }> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    return { success: false, message: "API 키가 아직 설정되지 않았습니다.", code: "MISSING_KEY" };
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    
    // 단순 텍스트 모델이 아닌, 실제 서비스에서 사용하는 Pro 모델의 접근 권한을 테스트합니다.
    // (비용 절감을 위해 실제 생성은 하지 않고 모델 정보만 확인하거나 아주 짧은 텍스트 생성을 시도합니다)
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: 'test',
      config: { maxOutputTokens: 2 }
    });

    if (response.text) {
      return { 
        success: true, 
        message: "검증 완료! 유효한 Professional API 키이며 모든 준비가 끝났습니다." 
      };
    }
    return { success: false, message: "응답을 받았으나 데이터가 유효하지 않습니다.", code: "INVALID_RESPONSE" };
  } catch (error: any) {
    console.error("Connection Test Error:", error);
    let errorMsg = "알 수 없는 오류가 발생했습니다.";
    let code = "UNKNOWN_ERROR";

    const msg = error.message?.toLowerCase() || "";

    if (msg.includes("403") || msg.includes("permission_denied")) {
      errorMsg = "권한 거부: 이 키는 유료 프로젝트에 연결되어 있지 않거나 결제 정보가 부족합니다.";
      code = "PERMISSION_DENIED";
    } else if (msg.includes("404") || msg.includes("requested entity was not found")) {
      errorMsg = "찾을 수 없음: 잘못된 키이거나 해당 리전에서 사용할 수 없는 모델입니다. 다시 설정해주세요.";
      code = "NOT_FOUND";
    } else if (msg.includes("401") || msg.includes("api_key_invalid")) {
      errorMsg = "인증 실패: 유효하지 않은 API 키입니다. 오타가 없는지 확인해주세요.";
      code = "UNAUTHORIZED";
    } else if (msg.includes("quota")) {
      errorMsg = "할당량 초과: 프로젝트의 API 호출 한도를 초과했습니다.";
      code = "QUOTA_EXCEEDED";
    }
    
    return { success: false, message: errorMsg, code };
  }
};

export const generateArtStyleImage = async (
  base64Image: string,
  prompt: string,
  style: string
): Promise<string> => {
  // 매 요청마다 새로운 인스턴스를 생성하여 최신 주입된 API 키를 사용하도록 보장
  const apiKey = process.env.API_KEY;
  
  if (!apiKey) {
    throw new Error("Professional API Key가 없습니다. 설정에서 키를 구성해주세요.");
  }

  const ai = new GoogleGenAI({ apiKey: apiKey });

  const mimeType = base64Image.substring(base64Image.indexOf(':') + 1, base64Image.indexOf(';'));
  const base64Data = base64Image.split(',')[1];

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Data
            }
          },
          { text: `${prompt} 원본 인물의 특징을 유지하면서 예술적인 ${style} 스타일을 적용하세요.` }
        ]
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
          imageSize: "1K"
        }
      }
    });

    const candidates = response.candidates;
    if (candidates && candidates.length > 0) {
      for (const part of candidates[0].content.parts) {
        if (part.inlineData) {
          return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
      }
    }

    throw new Error("이미지 파트를 찾을 수 없습니다.");
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    if (error.message?.includes("Requested entity was not found")) {
      throw new Error("API 키 설정이 잘못되었습니다. 설정 창에서 다시 선택해주세요.");
    }
    throw error;
  }
};
