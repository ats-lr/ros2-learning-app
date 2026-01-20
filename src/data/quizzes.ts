import type { Question } from '@/types'

export const quizzes: Question[] = [
  // ============================================
  // Basic Concepts - ノード、トピック、サービス、アクション
  // ============================================
  {
    id: 'basic-001',
    type: 'choice',
    category: 'basic-concepts',
    question: 'ROS 2においてノード（Node）とは何ですか？',
    options: [
      'ファイルシステム上のディレクトリ',
      'ROS 2グラフの参加者であり、他のノードと通信する計算単位',
      'メッセージを格納するデータベース',
      'ネットワークのIPアドレス'
    ],
    correctIndex: 1,
    explanation: 'ノードはROS 2グラフの参加者であり、クライアントライブラリを使用して他のノードと通信します。各ノードは1つの論理的な処理を担当する計算単位です。',
    difficulty: 'easy',
    source: 'ROS 2 Documentation - About Nodes',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Basic/About-Nodes.html'
  },
  {
    id: 'basic-002',
    type: 'choice',
    category: 'basic-concepts',
    question: 'ROS 2のトピック（Topic）通信の特徴として正しいものはどれですか？',
    options: [
      '1対1の同期通信のみサポート',
      '複数のパブリッシャーと複数のサブスクライバーが共存可能',
      'リクエスト/レスポンス形式の通信',
      '長時間処理専用の通信方式'
    ],
    correctIndex: 1,
    explanation: 'トピックはパブリッシュ・サブスクライブシステムを採用しており、1つのトピックに複数のパブリッシャーと複数のサブスクライバーが共存可能です。この「バス」の概念がROS 2を強力で柔軟なシステムにしています。',
    difficulty: 'easy',
    source: 'ROS 2 Documentation - About Topics',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Basic/About-Topics.html'
  },
  {
    id: 'basic-003',
    type: 'choice',
    category: 'basic-concepts',
    question: 'ROS 2のサービス（Service）とトピック（Topic）の主な違いは何ですか？',
    options: [
      'サービスはPythonでのみ使用可能',
      'トピックは同期通信、サービスは非同期通信',
      'サービスはリクエスト/レスポンス形式の同期通信、トピックは発行-購読形式の非同期通信',
      'サービスはファイル転送専用'
    ],
    correctIndex: 2,
    explanation: 'サービスは「リモートプロシージャコール」であり、クライアントがサーバーにリクエストを送り結果を待つ同期通信です。一方、トピックは継続的なデータストリームの配信に適した非同期の発行-購読形式です。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - About Services',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Basic/About-Services.html'
  },
  {
    id: 'basic-004',
    type: 'choice',
    category: 'basic-concepts',
    question: 'ROS 2のアクション（Action）はどのような場合に使用すべきですか？',
    options: [
      '即座に完了する短い処理',
      '長時間実行される処理でフィードバックやキャンセルが必要な場合',
      'ファイルの読み書き',
      '設定パラメータの変更'
    ],
    correctIndex: 1,
    explanation: 'アクションは「長時間実行されるリモートプロシージャコール」であり、フィードバックの送信とゴールのキャンセル/先取りが可能です。ロボットのナビゲーションなど、完了に時間がかかる処理に適しています。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - About Actions',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Basic/About-Actions.html'
  },
  {
    id: 'basic-005',
    type: 'fill-blank',
    category: 'basic-concepts',
    question: 'ROS 2のアクションメッセージは3つの要素で構成されます：リクエスト、___、フィードバック',
    blanks: ['レスポンス'],
    acceptableAnswers: [['レスポンス', 'response', 'Response', '応答', '結果']],
    explanation: 'アクションメッセージはリクエスト（request）、レスポンス（response）、フィードバック（feedback）の3つの要素で構成されます。',
    difficulty: 'easy',
    source: 'ROS 2 Documentation - About Actions',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Basic/About-Actions.html'
  },
  {
    id: 'basic-006',
    type: 'choice',
    category: 'basic-concepts',
    question: 'ROS 2のパラメータ（Parameter）の特徴として正しいものはどれですか？',
    options: [
      'グローバルに共有される設定値',
      '個々のノードに関連付けられた設定値で、起動時およびランタイム中に設定可能',
      'ファイルシステムに永続化される',
      'トピック経由でのみアクセス可能'
    ],
    correctIndex: 1,
    explanation: 'パラメータは個々のノードに関連付けられた設定値です。ノードの起動時およびランタイム中にコードを変更せずにノードを構成するために使用されます。',
    difficulty: 'easy',
    source: 'ROS 2 Documentation - About Parameters',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Basic/About-Parameters.html'
  },
  {
    id: 'basic-007',
    type: 'choice',
    category: 'basic-concepts',
    question: '1つのアクション名に対して存在できるアクションサーバーの数はいくつですか？',
    options: [
      '無制限',
      '最大3つ',
      '1つのみ',
      'ノード数と同じ'
    ],
    correctIndex: 2,
    explanation: '各アクション名に対して、アクションサーバーは1つのみ存在できます。一方、アクションクライアントは同じアクション名に対して複数存在できます。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - About Actions',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Basic/About-Actions.html'
  },
  {
    id: 'basic-008',
    type: 'choice',
    category: 'basic-concepts',
    question: 'サービスが長時間実行される処理に適さない理由は何ですか？',
    options: [
      'メモリ使用量が増大するため',
      'クライアントが結果を待機し続けるため',
      'ネットワーク帯域を消費するため',
      'CPUを100%使用するため'
    ],
    correctIndex: 1,
    explanation: 'サービスは「結果を迅速に返すことが期待される」ため、長時間実行される処理には適しません。クライアントは一般的に結果を待機しているためです。長時間処理にはアクションの使用が推奨されます。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - About Services',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Basic/About-Services.html'
  },

  // ============================================
  // Communication - QoS、DDS
  // ============================================
  {
    id: 'comm-001',
    type: 'choice',
    category: 'communication',
    question: 'ROS 2のQoS（Quality of Service）のReliabilityポリシーで、データ損失を許容する設定はどれですか？',
    options: [
      'Reliable',
      'Best effort',
      'Volatile',
      'Transient local'
    ],
    correctIndex: 1,
    explanation: 'Best effortはデータ損失を許容し、UDPと同程度の動作をします。Reliableはデータの確実な配信を保証し、TCPと同程度の信頼性を提供します。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - About QoS',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Quality-of-Service-Settings.html'
  },
  {
    id: 'comm-002',
    type: 'choice',
    category: 'communication',
    question: 'ROS 2のQoSで、センサーデータに適したプロファイルはどれですか？',
    options: [
      'デフォルトプロファイル（Reliable、Volatile）',
      'センサーデータプロファイル（Best effort、最新データ優先）',
      'サービスプロファイル（Reliable、大きなキュー）',
      'パラメータプロファイル（Transient local）'
    ],
    correctIndex: 1,
    explanation: 'センサーデータプロファイルは最新データを優先し、Best effortを採用しています。センサーは高頻度でデータを発行するため、古いデータより最新データが重要です。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - About QoS',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Quality-of-Service-Settings.html'
  },
  {
    id: 'comm-003',
    type: 'choice',
    category: 'communication',
    question: 'ROS 2のQoS Durabilityポリシーで、遅れて参加したサブスクライバーに過去のメッセージを配信する設定はどれですか？',
    options: [
      'Volatile',
      'Transient local',
      'Best effort',
      'Keep last'
    ],
    correctIndex: 1,
    explanation: 'Transient localは、パブリッシャーが送信したメッセージをローカルに保持し、後から参加したサブスクライバーにも配信します。Volatileは過去のメッセージを保持しません。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - About QoS',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Quality-of-Service-Settings.html'
  },
  {
    id: 'comm-004',
    type: 'fill-blank',
    category: 'communication',
    question: 'ROS 2の通信ミドルウェアとして使用されているのは___です。',
    blanks: ['DDS'],
    acceptableAnswers: [['DDS', 'Data Distribution Service']],
    explanation: 'ROS 2はDDS（Data Distribution Service）をミドルウェアとして使用しています。DDSは分散システム向けのパブリッシュ・サブスクライブ通信標準です。',
    difficulty: 'easy',
    source: 'ROS 2 Documentation',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts.html'
  },
  {
    id: 'comm-005',
    type: 'choice',
    category: 'communication',
    question: 'QoSの互換性について正しい説明はどれですか？',
    options: [
      'パブリッシャーとサブスクライバーのQoS設定は完全に一致する必要がある',
      'サブスクライバーの要求がパブリッシャーの提供より厳密でなければ接続が成立する',
      'QoS設定は自動的に調整される',
      'QoSは通信速度にのみ影響する'
    ],
    correctIndex: 1,
    explanation: 'サブスクライバーは要求するQoSプロファイルを、パブリッシャーは提供できる最大品質を設定します。要求されたすべてのポリシーが提供されたポリシー以上に厳密でない場合に接続が成立します。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - About QoS',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Quality-of-Service-Settings.html'
  },

  // ============================================
  // Client Libraries - rclpy、rclcpp
  // ============================================
  {
    id: 'client-001',
    type: 'choice',
    category: 'client-libraries',
    question: 'ROS 2のPythonクライアントライブラリの名前は何ですか？',
    options: [
      'rospy',
      'rclpy',
      'pyros2',
      'ros2py'
    ],
    correctIndex: 1,
    explanation: 'rclpyはROS 2のPythonクライアントライブラリです。ROS 1ではrospyが使用されていましたが、ROS 2ではrclpy（ROS Client Library for Python）に変更されました。',
    difficulty: 'easy',
    source: 'ROS 2 Documentation - Client Libraries',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Basic/About-Client-Libraries.html'
  },
  {
    id: 'client-002',
    type: 'choice',
    category: 'client-libraries',
    question: 'ROS 2のC++クライアントライブラリの名前は何ですか？',
    options: [
      'roscpp',
      'rclcpp',
      'cppros2',
      'ros2cpp'
    ],
    correctIndex: 1,
    explanation: 'rclcppはROS 2のC++クライアントライブラリです。ROS 1のroscppに相当し、ROS 2の全機能にアクセスできます。',
    difficulty: 'easy',
    source: 'ROS 2 Documentation - Client Libraries',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Basic/About-Client-Libraries.html'
  },
  {
    id: 'client-003',
    type: 'fill-blank',
    category: 'client-libraries',
    question: 'ROS 2でカスタムメッセージを定義するファイルの拡張子は.___です。',
    blanks: ['msg'],
    explanation: 'カスタムメッセージは.msgファイルで定義します。サービスは.srv、アクションは.actionファイルを使用します。',
    difficulty: 'easy',
    source: 'ROS 2 Documentation - Interfaces',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Basic/About-Interfaces.html'
  },
  {
    id: 'client-004',
    type: 'choice',
    category: 'client-libraries',
    question: 'ROS 2のメッセージ型で正しくないものはどれですか？',
    options: [
      'int32',
      'float64',
      'string',
      'map'
    ],
    correctIndex: 3,
    explanation: 'ROS 2のメッセージ型にはbool, int8-64, uint8-64, float32/64, string, 配列などがありますが、mapはプリミティブ型として存在しません。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - Interfaces',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Basic/About-Interfaces.html'
  },

  // ============================================
  // Build System - colcon、ament
  // ============================================
  {
    id: 'build-001',
    type: 'choice',
    category: 'build-system',
    question: 'ROS 2のデフォルトのビルドツールは何ですか？',
    options: [
      'catkin',
      'colcon',
      'cmake',
      'make'
    ],
    correctIndex: 1,
    explanation: 'colconはROS 2のデフォルトのビルドツールです。ROS 1ではcatkinが使用されていましたが、ROS 2ではcolcon（collective construction）に変更されました。',
    difficulty: 'easy',
    source: 'ROS 2 Documentation - Build System',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Beginner-Client-Libraries/Creating-Your-First-ROS2-Package.html'
  },
  {
    id: 'build-002',
    type: 'choice',
    category: 'build-system',
    question: 'ROS 2パッケージのメタ情報を記述するファイルは何ですか？',
    options: [
      'CMakeLists.txt',
      'setup.py',
      'package.xml',
      'config.yaml'
    ],
    correctIndex: 2,
    explanation: 'package.xmlはROS 2パッケージのメタ情報（名前、バージョン、依存関係など）を記述するファイルです。すべてのROS 2パッケージに必須です。',
    difficulty: 'easy',
    source: 'ROS 2 Documentation - Creating a Package',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Beginner-Client-Libraries/Creating-Your-First-ROS2-Package.html'
  },
  {
    id: 'build-003',
    type: 'fill-blank',
    category: 'build-system',
    question: 'ROS 2ワークスペースをビルドするコマンドは colcon ___ です。',
    blanks: ['build'],
    explanation: '「colcon build」コマンドでワークスペース内のすべてのパッケージをビルドします。',
    difficulty: 'easy',
    source: 'ROS 2 Documentation - Colcon Tutorial',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Beginner-Client-Libraries/Colcon-Tutorial.html'
  },
  {
    id: 'build-004',
    type: 'choice',
    category: 'build-system',
    question: 'ROS 2でPythonパッケージを作成する際のビルドタイプは何ですか？',
    options: [
      'ament_cmake',
      'ament_python',
      'catkin_python',
      'colcon_python'
    ],
    correctIndex: 1,
    explanation: 'Pythonパッケージにはament_pythonビルドタイプを使用します。C++パッケージにはament_cmakeを使用します。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - Creating a Package',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Beginner-Client-Libraries/Creating-Your-First-ROS2-Package.html'
  },
  {
    id: 'build-005',
    type: 'choice',
    category: 'build-system',
    question: 'colcon buildの後、環境をセットアップするために実行するファイルは何ですか？',
    options: [
      'install/setup.bash',
      'build/setup.bash',
      'src/setup.bash',
      'devel/setup.bash'
    ],
    correctIndex: 0,
    explanation: 'ビルド後、「source install/setup.bash」を実行して環境をセットアップします。ROS 1のdevelディレクトリとは異なり、ROS 2ではinstallディレクトリを使用します。',
    difficulty: 'easy',
    source: 'ROS 2 Documentation - Colcon Tutorial',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Beginner-Client-Libraries/Colcon-Tutorial.html'
  },

  // ============================================
  // Tools - ros2 CLI、RViz、rqt
  // ============================================
  {
    id: 'tools-001',
    type: 'choice',
    category: 'tools',
    question: '実行中のノードの一覧を表示するコマンドはどれですか？',
    options: [
      'ros2 topic list',
      'ros2 node list',
      'ros2 service list',
      'ros2 run list'
    ],
    correctIndex: 1,
    explanation: '「ros2 node list」コマンドで実行中のすべてのノードの一覧を表示できます。',
    difficulty: 'easy',
    source: 'ROS 2 Documentation - CLI Tools',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Beginner-CLI-Tools/Understanding-ROS2-Nodes.html'
  },
  {
    id: 'tools-002',
    type: 'choice',
    category: 'tools',
    question: 'トピックにパブリッシュされているメッセージをリアルタイムで表示するコマンドはどれですか？',
    options: [
      'ros2 topic info',
      'ros2 topic echo',
      'ros2 topic list',
      'ros2 topic pub'
    ],
    correctIndex: 1,
    explanation: '「ros2 topic echo <topic_name>」コマンドで、指定したトピックにパブリッシュされているメッセージをリアルタイムで表示できます。',
    difficulty: 'easy',
    source: 'ROS 2 Documentation - CLI Tools',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Beginner-CLI-Tools/Understanding-ROS2-Topics.html'
  },
  {
    id: 'tools-003',
    type: 'fill-blank',
    category: 'tools',
    question: 'ROS 2の3D可視化ツールの名前は___です。',
    blanks: ['RViz'],
    acceptableAnswers: [['RViz', 'rviz', 'rviz2', 'RViz2']],
    explanation: 'RViz（ROS Visualization）は、ROS 2の3D可視化ツールです。センサーデータ、ロボットモデル、計画された経路などを表示できます。',
    difficulty: 'easy',
    source: 'ROS 2 Documentation - RViz',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Intermediate/RViz/RViz-Main.html'
  },
  {
    id: 'tools-004',
    type: 'choice',
    category: 'tools',
    question: 'ROS 2でトピックデータを記録・再生するツールは何ですか？',
    options: [
      'rosbag',
      'rosbag2',
      'ros2bag',
      'topiclog'
    ],
    correctIndex: 1,
    explanation: 'rosbag2はROS 2でトピックデータを記録・再生するためのツールです。「ros2 bag record」や「ros2 bag play」コマンドで使用します。',
    difficulty: 'easy',
    source: 'ROS 2 Documentation - Recording and playing back data',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Beginner-CLI-Tools/Recording-And-Playing-Back-Data.html'
  },
  {
    id: 'tools-005',
    type: 'choice',
    category: 'tools',
    question: 'ノードのパラメータを取得するコマンドはどれですか？',
    options: [
      'ros2 param get <node_name> <param_name>',
      'ros2 node param <node_name> <param_name>',
      'ros2 get param <node_name> <param_name>',
      'ros2 parameter <node_name> <param_name>'
    ],
    correctIndex: 0,
    explanation: '「ros2 param get <node_name> <param_name>」コマンドで、指定したノードのパラメータ値を取得できます。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - Parameters',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Beginner-CLI-Tools/Understanding-ROS2-Parameters.html'
  },

  // ============================================
  // TF2 & URDF - 座標変換、ロボット記述
  // ============================================
  {
    id: 'tf2-001',
    type: 'choice',
    category: 'tf2-urdf',
    question: 'tf2とは何ですか？',
    options: [
      'ROS 2のテストフレームワーク',
      '座標フレーム間の変換を管理するライブラリ',
      'ファイル転送プロトコル',
      'トピックフィルタリングツール'
    ],
    correctIndex: 1,
    explanation: 'tf2は座標フレーム管理ライブラリで、複数の座標フレーム間の変換を時間を通じて追跡できます。ロボットシステムでは様々な座標フレーム（ワールド、ベース、センサーなど）の関係を管理する必要があります。',
    difficulty: 'easy',
    source: 'ROS 2 Documentation - About tf2',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Tf2.html'
  },
  {
    id: 'tf2-002',
    type: 'fill-blank',
    category: 'tf2-urdf',
    question: 'ロボットのリンクとジョイントを記述するXMLフォーマットは___です。',
    blanks: ['URDF'],
    acceptableAnswers: [['URDF', 'urdf', 'Unified Robot Description Format']],
    explanation: 'URDF（Unified Robot Description Format）は、ロボットのリンク、ジョイント、センサーなどを記述するXMLフォーマットです。',
    difficulty: 'easy',
    source: 'ROS 2 Documentation - URDF',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Intermediate/URDF/URDF-Main.html'
  },
  {
    id: 'tf2-003',
    type: 'choice',
    category: 'tf2-urdf',
    question: 'tf2で時間変化しない固定の変換を発行する機能は何ですか？',
    options: [
      'Dynamic Transform',
      'Static Transform',
      'Fixed Transform',
      'Constant Transform'
    ],
    correctIndex: 1,
    explanation: 'Static Transformは時間変化しない固定の変換を効率的に発行・保持します。センサーの取り付け位置など、固定された関係に使用します。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - About tf2',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Tf2.html'
  },
  {
    id: 'tf2-004',
    type: 'choice',
    category: 'tf2-urdf',
    question: 'URDFでロボットの可動部分を定義する要素は何ですか？',
    options: [
      '<link>',
      '<joint>',
      '<motor>',
      '<actuator>'
    ],
    correctIndex: 1,
    explanation: '<joint>要素はロボットの可動部分を定義します。<link>は剛体部分を、<joint>はリンク間の接続と動きの種類（回転、直動など）を定義します。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - URDF',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Intermediate/URDF/URDF-Main.html'
  },

  // ============================================
  // Navigation - Nav2、SLAM
  // ============================================
  {
    id: 'nav-001',
    type: 'choice',
    category: 'navigation',
    question: 'ROS 2の自律移動ナビゲーションスタックの名前は何ですか？',
    options: [
      'move_base',
      'Nav2 (Navigation2)',
      'ROS Navigation',
      'AutoNav'
    ],
    correctIndex: 1,
    explanation: 'Nav2（Navigation2）はROS 2の自律移動ナビゲーションスタックです。ROS 1のmove_baseに相当し、経路計画、障害物回避、回復動作などの機能を提供します。',
    difficulty: 'easy',
    source: 'Nav2 Documentation',
    sourceUrl: 'https://navigation.ros.org/'
  },
  {
    id: 'nav-002',
    type: 'fill-blank',
    category: 'navigation',
    question: '環境の地図を作成しながら自己位置を推定する技術は___です。',
    blanks: ['SLAM'],
    acceptableAnswers: [['SLAM', 'slam', 'Simultaneous Localization and Mapping']],
    explanation: 'SLAM（Simultaneous Localization and Mapping）は、ロボットが未知の環境で地図を作成しながら同時に自己位置を推定する技術です。',
    difficulty: 'easy',
    source: 'Nav2 Documentation - SLAM',
    sourceUrl: 'https://navigation.ros.org/tutorials/docs/navigation2_with_slam.html'
  },
  {
    id: 'nav-003',
    type: 'choice',
    category: 'navigation',
    question: 'Nav2で使用される2種類のコストマップはどれですか？',
    options: [
      'ローカルコストマップとグローバルコストマップ',
      '静的コストマップと動的コストマップ',
      '2Dコストマップと3Dコストマップ',
      '内部コストマップと外部コストマップ'
    ],
    correctIndex: 0,
    explanation: 'Nav2ではローカルコストマップ（近距離の障害物回避用）とグローバルコストマップ（大域的な経路計画用）の2種類を使用します。',
    difficulty: 'medium',
    source: 'Nav2 Documentation - Costmaps',
    sourceUrl: 'https://navigation.ros.org/configuration/packages/configuring-costmaps.html'
  },

  // ============================================
  // Advanced - ライフサイクル、エグゼキュータ
  // ============================================
  {
    id: 'adv-001',
    type: 'choice',
    category: 'advanced',
    question: 'ROS 2のライフサイクルノードの状態として正しくないものはどれですか？',
    options: [
      'Unconfigured',
      'Inactive',
      'Active',
      'Running'
    ],
    correctIndex: 3,
    explanation: 'ライフサイクルノードの主要な状態は、Unconfigured、Inactive、Active、Finalizedです。「Running」という状態は存在しません。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - Managed Nodes',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Lifecycle.html'
  },
  {
    id: 'adv-002',
    type: 'choice',
    category: 'advanced',
    question: 'ROS 2のコンポジション（Composition）の主な利点は何ですか？',
    options: [
      'ファイルサイズの削減',
      '同一プロセス内での複数ノード実行によるオーバーヘッド削減',
      'ネットワーク帯域の増加',
      'デバッグの簡略化'
    ],
    correctIndex: 1,
    explanation: 'コンポジションにより、複数のノードを同一プロセス内で実行できます。これによりプロセス間通信のオーバーヘッドが削減され、パフォーマンスが向上します。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - Composition',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Composition.html'
  },
  {
    id: 'adv-003',
    type: 'choice',
    category: 'advanced',
    question: 'ROS 2のエグゼキュータ（Executor）の役割は何ですか？',
    options: [
      'パッケージのビルド',
      'コールバックの実行を管理',
      'ファイルシステムの管理',
      'ネットワーク接続の確立'
    ],
    correctIndex: 1,
    explanation: 'エグゼキュータはノードのコールバック（サブスクリプション、タイマー、サービスなど）の実行を管理します。シングルスレッドとマルチスレッドのエグゼキュータがあります。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - Executors',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Executors.html'
  },
  {
    id: 'adv-004',
    type: 'fill-blank',
    category: 'advanced',
    question: 'ROS 2で複数のノードを同一プロセス内で実行する機能は___と呼ばれます。',
    blanks: ['Composition'],
    acceptableAnswers: [['Composition', 'composition', 'コンポジション']],
    explanation: 'Composition（コンポジション）により、複数のノードを同一プロセス内で実行できます。これによりプロセス間通信のオーバーヘッドを削減できます。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - Composition',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Composition.html'
  },
  {
    id: 'adv-005',
    type: 'choice',
    category: 'advanced',
    question: 'ROS 2のセキュリティ機能（SROS2）で保護されるものはどれですか？',
    options: [
      'ソースコードのみ',
      'ノード間の通信（認証、暗号化、アクセス制御）',
      'ファイルシステムのみ',
      'ビルドプロセスのみ'
    ],
    correctIndex: 1,
    explanation: 'SROS2はノード間の通信を保護します。認証（通信相手の確認）、暗号化（データの保護）、アクセス制御（許可された操作の制限）を提供します。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - Security',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Security.html'
  }
]

export function getQuizzesByCategory(categoryId: string): Question[] {
  return quizzes.filter(q => q.category === categoryId)
}

export function getRandomQuizzes(count: number, categoryId?: string): Question[] {
  const filtered = categoryId ? getQuizzesByCategory(categoryId) : quizzes
  const shuffled = [...filtered].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, count)
}

export function getQuizzesByDifficulty(difficulty: 'easy' | 'medium' | 'hard'): Question[] {
  return quizzes.filter(q => q.difficulty === difficulty)
}
