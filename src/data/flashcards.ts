import type { FlashCard } from '@/types'

export const flashcards: FlashCard[] = [
  // ============================================
  // Basic Concepts
  // ============================================
  {
    id: 'fc-basic-001',
    category: 'basic-concepts',
    front: 'ノード (Node)',
    back: 'ROS 2グラフの参加者であり、クライアントライブラリを使用して他のノードと通信する計算単位。複数のパブリッシャー、サブスクライバー、サービス、アクションを持てる。',
    source: 'ROS 2 Documentation',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Basic/About-Nodes.html',
    tags: ['core', 'beginner']
  },
  {
    id: 'fc-basic-002',
    category: 'basic-concepts',
    front: 'トピック (Topic)',
    back: 'パブリッシュ・サブスクライブ形式の非同期通信チャネル。複数のパブリッシャーとサブスクライバーが共存可能。センサーデータなど継続的なデータストリームに適している。',
    source: 'ROS 2 Documentation',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Basic/About-Topics.html',
    tags: ['core', 'communication']
  },
  {
    id: 'fc-basic-003',
    category: 'basic-concepts',
    front: 'サービス (Service)',
    back: 'リクエスト/レスポンス形式の同期通信。クライアントがサーバーにリクエストを送り、結果を待つ。短時間で完了する処理に適している。',
    source: 'ROS 2 Documentation',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Basic/About-Services.html',
    tags: ['core', 'communication']
  },
  {
    id: 'fc-basic-004',
    category: 'basic-concepts',
    front: 'アクション (Action)',
    back: '長時間実行されるリモートプロシージャコール。フィードバックの送信とゴールのキャンセル/先取りが可能。ナビゲーションなど時間がかかる処理に適している。',
    source: 'ROS 2 Documentation',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Basic/About-Actions.html',
    tags: ['core', 'communication']
  },
  {
    id: 'fc-basic-005',
    category: 'basic-concepts',
    front: 'パラメータ (Parameter)',
    back: '個々のノードに関連付けられた設定値。起動時およびランタイム中にコードを変更せずにノードを構成できる。bool、int、float、string、配列などの型をサポート。',
    source: 'ROS 2 Documentation',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Basic/About-Parameters.html',
    tags: ['core', 'configuration']
  },
  {
    id: 'fc-basic-006',
    category: 'basic-concepts',
    front: 'Launchファイル',
    back: '複数のノードを同時に起動し、設定するためのファイル。Python (.launch.py)、XML (.launch.xml)、YAML (.launch.yaml) 形式をサポート。',
    source: 'ROS 2 Documentation',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Intermediate/Launch/Launch-Main.html',
    tags: ['core', 'launch']
  },

  // ============================================
  // Communication
  // ============================================
  {
    id: 'fc-comm-001',
    category: 'communication',
    front: 'QoS (Quality of Service)',
    back: '通信の品質を制御する設定。Reliability（信頼性）、Durability（永続性）、History（履歴）、Depth（深度）などのポリシーで構成。',
    source: 'ROS 2 Documentation',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Quality-of-Service-Settings.html',
    tags: ['qos', 'intermediate']
  },
  {
    id: 'fc-comm-002',
    category: 'communication',
    front: 'QoS Reliability: Reliable vs Best Effort',
    back: 'Reliable: データの確実な配信を保証（TCP相当）\nBest Effort: データ損失を許容、低遅延優先（UDP相当）',
    source: 'ROS 2 Documentation',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Quality-of-Service-Settings.html',
    tags: ['qos', 'intermediate']
  },
  {
    id: 'fc-comm-003',
    category: 'communication',
    front: 'QoS Durability: Volatile vs Transient Local',
    back: 'Volatile: 過去のメッセージを保持しない\nTransient Local: 遅れて参加したサブスクライバーにも過去のメッセージを配信',
    source: 'ROS 2 Documentation',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Quality-of-Service-Settings.html',
    tags: ['qos', 'intermediate']
  },
  {
    id: 'fc-comm-004',
    category: 'communication',
    front: 'DDS (Data Distribution Service)',
    back: 'ROS 2の通信ミドルウェア。OMG標準のパブリッシュ・サブスクライブ通信プロトコル。複数のベンダー実装（Fast DDS、Cyclone DDS等）から選択可能。',
    source: 'ROS 2 Documentation',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Different-Middleware-Vendors.html',
    tags: ['dds', 'middleware']
  },
  {
    id: 'fc-comm-005',
    category: 'communication',
    front: 'ROS_DOMAIN_ID',
    back: '同一ネットワーク上のROS 2ノードグループを分離するための環境変数。0-101の範囲で設定。同じIDを持つノードのみが通信可能。',
    source: 'ROS 2 Documentation',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Domain-ID.html',
    tags: ['network', 'configuration']
  },

  // ============================================
  // Client Libraries
  // ============================================
  {
    id: 'fc-client-001',
    category: 'client-libraries',
    front: 'rclpy',
    back: 'ROS 2のPythonクライアントライブラリ。ROS Client Library for Python。ノード作成、Pub/Sub、サービス、アクションなどの機能を提供。',
    codeExample: 'import rclpy\nfrom rclpy.node import Node\n\nclass MyNode(Node):\n    def __init__(self):\n        super().__init__("my_node")',
    tags: ['python', 'library']
  },
  {
    id: 'fc-client-002',
    category: 'client-libraries',
    front: 'rclcpp',
    back: 'ROS 2のC++クライアントライブラリ。ROS Client Library for C++。高パフォーマンスが必要な場合に使用。',
    codeExample: '#include "rclcpp/rclcpp.hpp"\n\nclass MyNode : public rclcpp::Node {\npublic:\n    MyNode() : Node("my_node") {}\n};',
    tags: ['cpp', 'library']
  },
  {
    id: 'fc-client-003',
    category: 'client-libraries',
    front: 'メッセージ型 (.msg)',
    back: 'トピック通信で使用するデータ構造を定義するファイル。プリミティブ型（bool, int32, float64, string等）と他のメッセージ型を組み合わせて定義。',
    codeExample: '# Point.msg\nfloat64 x\nfloat64 y\nfloat64 z',
    tags: ['interface', 'message']
  },
  {
    id: 'fc-client-004',
    category: 'client-libraries',
    front: 'サービス定義 (.srv)',
    back: 'サービス通信のリクエストとレスポンスを定義するファイル。---で区切ってリクエスト部とレスポンス部を記述。',
    codeExample: '# AddTwoInts.srv\nint64 a\nint64 b\n---\nint64 sum',
    tags: ['interface', 'service']
  },
  {
    id: 'fc-client-005',
    category: 'client-libraries',
    front: 'アクション定義 (.action)',
    back: 'アクション通信のゴール、結果、フィードバックを定義するファイル。---で3つのセクションに分割。',
    codeExample: '# Fibonacci.action\nint32 order\n---\nint32[] sequence\n---\nint32[] partial_sequence',
    tags: ['interface', 'action']
  },

  // ============================================
  // Build System
  // ============================================
  {
    id: 'fc-build-001',
    category: 'build-system',
    front: 'colcon',
    back: 'ROS 2のデフォルトビルドツール。collective constructionの略。ワークスペース内の全パッケージを依存関係順にビルド。',
    codeExample: 'colcon build\ncolcon build --packages-select my_package\ncolcon build --symlink-install',
    tags: ['build', 'tool']
  },
  {
    id: 'fc-build-002',
    category: 'build-system',
    front: 'package.xml',
    back: 'ROS 2パッケージのメタ情報を記述するファイル。パッケージ名、バージョン、依存関係、ビルドタイプなどを定義。',
    codeExample: '<?xml version="1.0"?>\n<package format="3">\n  <name>my_package</name>\n  <version>0.0.1</version>\n  <depend>rclpy</depend>\n</package>',
    tags: ['package', 'configuration']
  },
  {
    id: 'fc-build-003',
    category: 'build-system',
    front: 'ament_python vs ament_cmake',
    back: 'ament_python: Pythonパッケージ用のビルドタイプ\nament_cmake: C++パッケージ用のビルドタイプ（CMakeLists.txt必須）',
    tags: ['build', 'ament']
  },
  {
    id: 'fc-build-004',
    category: 'build-system',
    front: 'ワークスペース構造',
    back: 'src/: ソースパッケージ\nbuild/: ビルド中間ファイル\ninstall/: インストール済みファイル\nlog/: ビルドログ',
    codeExample: 'mkdir -p ~/ros2_ws/src\ncd ~/ros2_ws\ncolcon build\nsource install/setup.bash',
    tags: ['workspace', 'structure']
  },

  // ============================================
  // Tools
  // ============================================
  {
    id: 'fc-tools-001',
    category: 'tools',
    front: 'ros2 node コマンド',
    back: 'ノードの情報を取得するコマンド群。\nros2 node list: ノード一覧\nros2 node info <node>: ノード詳細',
    codeExample: 'ros2 node list\nros2 node info /turtlesim',
    tags: ['cli', 'node']
  },
  {
    id: 'fc-tools-002',
    category: 'tools',
    front: 'ros2 topic コマンド',
    back: 'トピックを操作するコマンド群。\nlist: 一覧\necho: メッセージ表示\npub: パブリッシュ\ninfo: 詳細情報',
    codeExample: 'ros2 topic list\nros2 topic echo /cmd_vel\nros2 topic pub /cmd_vel geometry_msgs/Twist "{}"',
    tags: ['cli', 'topic']
  },
  {
    id: 'fc-tools-003',
    category: 'tools',
    front: 'ros2 service コマンド',
    back: 'サービスを操作するコマンド群。\nlist: 一覧\ncall: サービス呼び出し\ntype: サービス型表示',
    codeExample: 'ros2 service list\nros2 service call /spawn turtlesim/srv/Spawn "{x: 2, y: 2}"',
    tags: ['cli', 'service']
  },
  {
    id: 'fc-tools-004',
    category: 'tools',
    front: 'RViz2',
    back: 'ROS 2の3D可視化ツール。センサーデータ、ロボットモデル、経路、点群などを表示。プラグインで機能拡張可能。',
    codeExample: 'ros2 run rviz2 rviz2',
    tags: ['visualization', 'tool']
  },
  {
    id: 'fc-tools-005',
    category: 'tools',
    front: 'rosbag2',
    back: 'トピックデータを記録・再生するツール。デバッグ、テスト、データ収集に使用。',
    codeExample: 'ros2 bag record -a  # 全トピック記録\nros2 bag record /topic1 /topic2\nros2 bag play rosbag2_xxx',
    tags: ['recording', 'tool']
  },
  {
    id: 'fc-tools-006',
    category: 'tools',
    front: 'rqt',
    back: 'ROS 2のGUIツールフレームワーク。rqt_graph（ノードグラフ表示）、rqt_console（ログ表示）、rqt_plot（データプロット）などのプラグインを含む。',
    codeExample: 'ros2 run rqt_graph rqt_graph\nros2 run rqt_console rqt_console',
    tags: ['gui', 'tool']
  },

  // ============================================
  // TF2 & URDF
  // ============================================
  {
    id: 'fc-tf2-001',
    category: 'tf2-urdf',
    front: 'tf2',
    back: '座標フレーム管理ライブラリ。複数の座標フレーム間の変換を時間を通じて追跡。TransformBroadcaster（変換発行）とTransformListener（変換受信）で構成。',
    source: 'ROS 2 Documentation',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Tf2.html',
    tags: ['transform', 'coordinate']
  },
  {
    id: 'fc-tf2-002',
    category: 'tf2-urdf',
    front: 'Static Transform vs Dynamic Transform',
    back: 'Static Transform: 時間変化しない固定の変換（センサー取り付け位置等）\nDynamic Transform: 時間と共に変化する変換（ロボットの関節等）',
    tags: ['transform', 'tf2']
  },
  {
    id: 'fc-tf2-003',
    category: 'tf2-urdf',
    front: 'URDF (Unified Robot Description Format)',
    back: 'ロボットの構造を記述するXMLフォーマット。<link>（剛体）と<joint>（接続・可動部）で構成。視覚、衝突、慣性情報を含む。',
    source: 'ROS 2 Documentation',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Intermediate/URDF/URDF-Main.html',
    tags: ['robot', 'description']
  },
  {
    id: 'fc-tf2-004',
    category: 'tf2-urdf',
    front: 'URDFのジョイントタイプ',
    back: 'revolute: 回転（角度制限あり）\ncontinuous: 連続回転（制限なし）\nprismatic: 直動\nfixed: 固定\nfloating: 6自由度\nplanar: 平面移動',
    tags: ['urdf', 'joint']
  },

  // ============================================
  // Navigation
  // ============================================
  {
    id: 'fc-nav-001',
    category: 'navigation',
    front: 'Nav2 (Navigation2)',
    back: 'ROS 2の自律移動ナビゲーションスタック。経路計画、障害物回避、回復動作を提供。Behavior Trees、コストマップ、プランナーで構成。',
    source: 'Nav2 Documentation',
    sourceUrl: 'https://navigation.ros.org/',
    tags: ['navigation', 'stack']
  },
  {
    id: 'fc-nav-002',
    category: 'navigation',
    front: 'SLAM',
    back: 'Simultaneous Localization and Mapping。未知環境で地図作成と自己位置推定を同時に行う技術。slam_toolbox、cartographerなどの実装がある。',
    tags: ['mapping', 'localization']
  },
  {
    id: 'fc-nav-003',
    category: 'navigation',
    front: 'コストマップ (Costmap)',
    back: '環境を2Dグリッドで表現し、各セルに移動コストを割り当てた地図。障害物=高コスト、自由空間=低コスト。グローバル（大域）とローカル（局所）の2種類。',
    tags: ['navigation', 'planning']
  },
  {
    id: 'fc-nav-004',
    category: 'navigation',
    front: 'AMCL (Adaptive Monte Carlo Localization)',
    back: 'パーティクルフィルタベースの自己位置推定アルゴリズム。既知の地図上でロボットの位置を推定。センサーデータと地図のマッチングを使用。',
    tags: ['localization', 'algorithm']
  },

  // ============================================
  // Advanced
  // ============================================
  {
    id: 'fc-adv-001',
    category: 'advanced',
    front: 'ライフサイクルノード (Managed Node)',
    back: '状態遷移を持つノード。Unconfigured→Inactive→Active→Finalized の状態を持ち、configure/activate/deactivate/cleanup などの遷移を制御可能。',
    source: 'ROS 2 Documentation',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Lifecycle.html',
    tags: ['lifecycle', 'managed']
  },
  {
    id: 'fc-adv-002',
    category: 'advanced',
    front: 'エグゼキュータ (Executor)',
    back: 'ノードのコールバック実行を管理するオブジェクト。SingleThreadedExecutor（単一スレッド）とMultiThreadedExecutor（マルチスレッド）がある。',
    source: 'ROS 2 Documentation',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Executors.html',
    tags: ['executor', 'threading']
  },
  {
    id: 'fc-adv-003',
    category: 'advanced',
    front: 'コンポジション (Composition)',
    back: '複数のノードを同一プロセス内で実行する機能。プロセス間通信のオーバーヘッドを削減し、パフォーマンスを向上。',
    source: 'ROS 2 Documentation',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Composition.html',
    tags: ['composition', 'performance']
  },
  {
    id: 'fc-adv-004',
    category: 'advanced',
    front: 'SROS2 (Secure ROS 2)',
    back: 'ROS 2のセキュリティ機能。認証（通信相手確認）、暗号化（データ保護）、アクセス制御（操作制限）を提供。DDS-Securityに基づく。',
    source: 'ROS 2 Documentation',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Security.html',
    tags: ['security', 'sros2']
  },
  {
    id: 'fc-adv-005',
    category: 'advanced',
    front: 'Callback Group',
    back: 'コールバックの実行方法を制御するグループ。MutuallyExclusive（排他実行）とReentrant（並列実行可能）の2種類。',
    tags: ['executor', 'callback']
  }
]

export function getFlashcardsByCategory(categoryId: string): FlashCard[] {
  return flashcards.filter(fc => fc.category === categoryId)
}

export function getRandomFlashcards(count: number, categoryId?: string): FlashCard[] {
  const filtered = categoryId ? getFlashcardsByCategory(categoryId) : flashcards
  const shuffled = [...filtered].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, count)
}
