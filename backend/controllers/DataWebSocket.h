#pragma once
#include <drogon/WebSocketController.h>
#include <json/json.h>
#include <fstream>
#include <thread>
#include <chrono>

using namespace drogon;

class DataWebSocket : public WebSocketController<DataWebSocket> {
private: 
	Json::Value m_root;
public:
	DataWebSocket();
	void handleNewMessage(const WebSocketConnectionPtr& conn, std::string&& message, const WebSocketMessageType& type) override;

	void handleNewConnection(const HttpRequestPtr&, const WebSocketConnectionPtr& conn) override;

	void handleConnectionClosed(const WebSocketConnectionPtr& conn) override;

	WS_PATH_LIST_BEGIN
		WS_PATH_ADD("/simCutting");  // 客户端连接 ws://localhost:8080/simCutting
	WS_PATH_LIST_END
};
