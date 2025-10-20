#include "DataWebSocket.h"
#include <fstream>



DataWebSocket::DataWebSocket() 
	:WebSocketController<DataWebSocket>()
{
	std::ifstream file("SimCut_normalized.json");
	if (!file.is_open()) {
		LOG_ERROR << "Failed to open SimCut_normalized.json";	
	}
	file >> m_root;
}

void DataWebSocket::handleNewMessage(const WebSocketConnectionPtr& conn, std::string&& message, const WebSocketMessageType& type) {
	// 这里可以接收来自客户端的消息
	LOG_INFO << "Received message: " << message;
}

void DataWebSocket::handleNewConnection(const HttpRequestPtr&, const WebSocketConnectionPtr& conn) {
	LOG_INFO << "New WebSocket connection established";


	// 启动一个线程持续推送数据
	std::thread([conn, this]() {		
		int64_t startPts = m_root[0]["pts"].asInt64();

		for (int i = 0; i < int(m_root.size()); ++i) {
			if (!conn->connected()) break;

			const Json::Value& frame = m_root[i];
			// 当前pts
			int64_t currentPts = frame["pts"].asInt64();
			// 下一个pts（用于计算延迟）
			int64_t nextPts = (i + 1 < int(m_root.size())) ? m_root[i + 1]["pts"].asInt64() : currentPts;

			Json::StreamWriterBuilder writer;
			std::string msg = Json::writeString(writer, m_root[i]["frame"]);
			conn->send(msg);

			// 计算下次发送间隔（单位毫秒）
			int64_t delta = nextPts - currentPts;
			if (delta < 0) delta = 0;

			std::this_thread::sleep_for(std::chrono::milliseconds(delta / 10));
		}
		conn->shutdown();
		}).detach();
}

void DataWebSocket::handleConnectionClosed(const WebSocketConnectionPtr& conn) {
	LOG_INFO << "WebSocket connection closed";
}
