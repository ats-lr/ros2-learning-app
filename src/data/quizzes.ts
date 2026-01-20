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
  },

  // ============================================
  // 設計パターン・アーキテクチャ（Design Patterns & Architecture）
  // 開発者が設計段階で必要な知識
  // ============================================
  {
    id: 'design-001',
    type: 'choice',
    category: 'advanced',
    question: 'MultiThreadedExecutorを使用する際、同じコールバックグループ内のコールバックはどのように実行されますか？',
    options: [
      '常に並列に実行される',
      'Mutually Exclusiveグループでは直列、Reentrantグループでは並列に実行される',
      '常に直列に実行される',
      'ランダムな順序で実行される'
    ],
    correctIndex: 1,
    explanation: 'Mutually Exclusiveコールバックグループ内のコールバックは同時実行されません。Reentrantグループ内のコールバックは並列実行が許可されます。異なるグループ間のコールバックは常に並列実行可能です。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - About Executors',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Executors.html'
  },
  {
    id: 'design-002',
    type: 'choice',
    category: 'advanced',
    question: 'ノード間通信でTopic、Service、Actionの選択基準として最も適切なものはどれですか？',
    options: [
      'データ量が多い場合はService、少ない場合はTopic',
      '継続的なデータストリームはTopic、即座の応答はService、長時間処理でフィードバックが必要な場合はAction',
      '同期通信にはTopic、非同期通信にはService',
      'セキュリティが必要な場合はAction、不要な場合はTopic'
    ],
    correctIndex: 1,
    explanation: 'Topicは継続的なデータストリーム（センサーデータなど）に適し、Serviceは即座に結果を返す処理（設定変更など）に適し、Actionは長時間実行される処理でフィードバックやキャンセルが必要な場合（ナビゲーションなど）に適しています。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - About Actions',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Basic/About-Actions.html'
  },
  {
    id: 'design-003',
    type: 'choice',
    category: 'advanced',
    question: 'インプロセス通信（Intra-process communication）でゼロコピーを実現するために必要な条件はどれですか？',
    options: [
      'std::shared_ptrを使用する',
      'const参照を使用する',
      'std::unique_ptrを使用する',
      'raw pointerを使用する'
    ],
    correctIndex: 2,
    explanation: 'ゼロコピーを実現するにはstd::unique_ptrでパブリッシュ・サブスクライブする必要があります。const参照やstd::shared_ptrではコピーが発生します。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - Intra-Process Communication',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Demos/Intra-Process-Communication.html'
  },
  {
    id: 'design-004',
    type: 'choice',
    category: 'advanced',
    question: 'ROS 2のDomain IDの推奨される安全な範囲はどれですか？',
    options: [
      '0〜255',
      '0〜101',
      '0〜65535',
      '1〜1000'
    ],
    correctIndex: 1,
    explanation: 'Domain IDは0〜101が最も安全な範囲として推奨されています。これはUDPポートの割り当て計算とOSのエフェメラルポート範囲との衝突を避けるためです。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - About Domain ID',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Domain-ID.html'
  },
  {
    id: 'design-005',
    type: 'choice',
    category: 'advanced',
    question: 'コンポーネントコンテナの種類として正しくないものはどれですか？',
    options: [
      'component_container（シングルスレッド）',
      'component_container_mt（マルチスレッド）',
      'component_container_isolated（コンポーネント分離）',
      'component_container_realtime（リアルタイム）'
    ],
    correctIndex: 3,
    explanation: 'ROS 2には3種類のコンポーネントコンテナがあります：component_container（シングルスレッド）、component_container_mt（マルチスレッド）、component_container_isolated（各コンポーネントに個別のエグゼキュータ）。realtime版は存在しません。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - Composition',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Intermediate/Composition.html'
  },
  {
    id: 'design-006',
    type: 'choice',
    category: 'communication',
    question: 'QoSのDeadlineポリシーの目的は何ですか？',
    options: [
      'メッセージの最大サイズを制限する',
      '期待されるメッセージ間の最大時間間隔を設定する',
      'ネットワーク帯域を制限する',
      'メッセージの暗号化期限を設定する'
    ],
    correctIndex: 1,
    explanation: 'Deadlineポリシーは、パブリッシャーがメッセージを発行する期待される最大間隔、またはサブスクライバーがメッセージを受信する期待される最大間隔を設定します。違反時にイベントが発生します。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - About QoS',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Quality-of-Service-Settings.html'
  },
  {
    id: 'design-007',
    type: 'choice',
    category: 'communication',
    question: 'QoSのLivelinessポリシーで「manual by topic」を選択した場合、何が必要ですか？',
    options: [
      '自動的に生存確認が行われる',
      'パブリッシャーが定期的にassert_liveliness()を呼び出す必要がある',
      'サブスクライバーが生存確認を要求する',
      '特別な設定は不要'
    ],
    correctIndex: 1,
    explanation: 'manual by topicでは、パブリッシャーが定期的にassert_liveliness()を呼び出して生存を主張する必要があります。automaticでは自動的に行われます。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - About QoS',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Quality-of-Service-Settings.html'
  },
  {
    id: 'design-008',
    type: 'fill-blank',
    category: 'advanced',
    question: 'ライフサイクルノードで、Unconfigured状態からInactive状態に遷移するトランジションは___です。',
    blanks: ['configure'],
    acceptableAnswers: [['configure', 'Configure', 'on_configure']],
    explanation: 'ライフサイクルノードの遷移: Unconfigured→(configure)→Inactive→(activate)→Active。configureでリソースの初期化を行います。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - Managed Nodes',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Lifecycle.html'
  },
  {
    id: 'design-009',
    type: 'choice',
    category: 'advanced',
    question: 'StaticSingleThreadedExecutorの特徴として正しいものはどれですか？',
    options: [
      '複数のスレッドを使用する',
      'ノード構造を実行時に動的にスキャンする',
      '起動時に一度だけノード構造をスキャンし、オーバーヘッドを削減する',
      '常に最新のノード構造を反映する'
    ],
    correctIndex: 2,
    explanation: 'StaticSingleThreadedExecutorは起動時に一度だけノード構造をスキャンし、実行時のオーバーヘッドを削減します。起動後にサブスクリプションやタイマーを動的に追加しないノードに最適です。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - About Executors',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Executors.html'
  },
  {
    id: 'design-010',
    type: 'choice',
    category: 'communication',
    question: 'QoS互換性について、Best effortパブリッシャーとReliableサブスクライバーの組み合わせはどうなりますか？',
    options: [
      '接続が成立し、Reliableで通信する',
      '接続が成立し、Best effortで通信する',
      '接続が成立しない（非互換）',
      '自動的にQoSが調整される'
    ],
    correctIndex: 2,
    explanation: 'Reliableサブスクライバーの要求をBest effortパブリッシャーは満たせないため、接続は成立しません。パブリッシャーの提供する品質はサブスクライバーの要求以上である必要があります。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - About QoS',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Quality-of-Service-Settings.html'
  },
  {
    id: 'design-011',
    type: 'choice',
    category: 'advanced',
    question: 'ライフサイクルノードを使用する主な利点は何ですか？',
    options: [
      'パフォーマンスの向上',
      'ノードの起動・停止を外部から制御可能で、システム全体の協調起動が可能',
      'メモリ使用量の削減',
      'ネットワーク帯域の節約'
    ],
    correctIndex: 1,
    explanation: 'ライフサイクルノードにより、外部からノードの状態を制御でき、複数ノードの協調的な起動・停止・エラー回復が可能になります。これはロボットシステムの確定的な動作に重要です。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - Managed Nodes',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Lifecycle.html'
  },
  {
    id: 'design-012',
    type: 'choice',
    category: 'advanced',
    question: '複数のノードを1つのプロセスで実行する場合、ros2 component listコマンドで表示されるのはどのような場合ですか？',
    options: [
      'すべてのコンポジションで表示される',
      'ランタイムコンポジション（ROSサービス経由）でロードした場合のみ',
      'コンパイル時コンポジションの場合のみ',
      'dlopenでロードした場合のみ'
    ],
    correctIndex: 1,
    explanation: 'ros2 component listで表示されるのは、ランタイムコンポジション（ros2 component loadコマンドやROSサービス経由）でロードされたコンポーネントのみです。コンパイル時コンポジションは表示されません。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - Composition',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Intermediate/Composition.html'
  },
  {
    id: 'design-013',
    type: 'choice',
    category: 'build-system',
    question: 'ワークスペースのoverlay/underlay構造について正しいものはどれですか？',
    options: [
      'underlayのパッケージが常に優先される',
      'overlayのパッケージがunderlayより優先され、同名パッケージを上書きする',
      'overlay/underlayは互いに独立している',
      '複数のoverlayを持つことはできない'
    ],
    correctIndex: 1,
    explanation: 'overlayをsourceするとunderlayより優先されます。同名のパッケージがある場合、overlayのパッケージが使用されます。複数層のoverlay構造も可能です。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - Creating a Workspace',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Beginner-Client-Libraries/Creating-A-Workspace/Creating-A-Workspace.html'
  },
  {
    id: 'design-014',
    type: 'choice',
    category: 'advanced',
    question: 'Action Serverのゴールハンドラーで長時間処理を行う場合、どのように実装すべきですか？',
    options: [
      'ゴールハンドラー内で直接処理を実行する',
      '別スレッドで処理を実行し、ゴールハンドラーはすぐに返す',
      'タイマーを使用して処理を分割する',
      'サービスに処理を委譲する'
    ],
    correctIndex: 1,
    explanation: 'ゴールハンドラー（accepted callback）は「エグゼキュータをブロックしないように素早く返す必要がある」ため、長時間処理は別スレッドで実行し、フィードバックやキャンセルチェックを行います。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - Writing an Action Server',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Intermediate/Writing-an-Action-Server-Client/Cpp.html'
  },
  {
    id: 'design-015',
    type: 'choice',
    category: 'communication',
    question: 'QoSのHistoryポリシーで「Keep all」を選択した場合のリスクは何ですか？',
    options: [
      'データ損失が発生する',
      'ミドルウェアのリソース制限までメモリを消費する可能性がある',
      '通信速度が低下する',
      'パブリッシャーが停止する'
    ],
    correctIndex: 1,
    explanation: 'Keep allはすべてのサンプルを保持しようとするため、ミドルウェアのリソース制限に達するまでメモリを消費する可能性があります。高頻度パブリッシュでは注意が必要です。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - About QoS',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Quality-of-Service-Settings.html'
  },
  {
    id: 'design-016',
    type: 'fill-blank',
    category: 'advanced',
    question: 'インプロセス通信を有効にするNodeOptionsの設定は use_intra_process_comms(___) です。',
    blanks: ['true'],
    acceptableAnswers: [['true', 'True']],
    explanation: 'rclcpp::NodeOptions().use_intra_process_comms(true)でインプロセス通信を有効にします。これにより同一プロセス内のノード間でゼロコピー通信が可能になります。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - Intra-Process Communication',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Demos/Intra-Process-Communication.html'
  },
  {
    id: 'design-017',
    type: 'choice',
    category: 'advanced',
    question: 'エグゼキュータがコールバックを処理する順序について正しいものはどれですか？',
    options: [
      '厳密なFIFO順',
      '優先度順',
      'wait setの準備状況に基づくラウンドロビン',
      'ランダム'
    ],
    correctIndex: 2,
    explanation: 'エグゼキュータはwait setの準備状況に基づいてラウンドロビン方式でコールバックを処理します。厳密なFIFO順ではなく、トピック間の公平性を優先します。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - About Executors',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Executors.html'
  },
  {
    id: 'design-018',
    type: 'choice',
    category: 'communication',
    question: 'Transient localパブリッシャーとVolatileサブスクライバーの組み合わせはどうなりますか？',
    options: [
      '接続が成立しない',
      '接続は成立するが、遅延参加したサブスクライバーは過去のメッセージを受け取れない',
      '接続が成立し、過去のメッセージも受け取れる',
      '自動的にTransient localに昇格する'
    ],
    correctIndex: 1,
    explanation: 'Transient localパブリッシャーとVolatileサブスクライバーは互換性があり接続できますが、Volatileサブスクライバーは過去のメッセージ配信を要求しないため、遅延参加時に過去のメッセージは受け取れません。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - About QoS',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Quality-of-Service-Settings.html'
  },
  {
    id: 'design-019',
    type: 'choice',
    category: 'advanced',
    question: 'ライフサイクルノードのActive状態からInactive状態に戻すトランジションは何ですか？',
    options: [
      'shutdown',
      'deactivate',
      'cleanup',
      'unconfigure'
    ],
    correctIndex: 1,
    explanation: 'Active→(deactivate)→Inactive。deactivateでノードの処理を一時停止します。cleanupはInactive→Unconfiguredへの遷移です。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - Managed Nodes',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Lifecycle.html'
  },
  {
    id: 'design-020',
    type: 'choice',
    category: 'advanced',
    question: '1つのコンピュータで120以上のROS 2プロセスを実行する際の問題は何ですか？',
    options: [
      'CPU使用率が100%になる',
      'メモリが不足する',
      '異なるDomain ID間でUDPポートが衝突する可能性がある',
      'ネットワーク帯域が不足する'
    ],
    correctIndex: 2,
    explanation: '各ROS 2プロセスは1つのDDS participantを作成し、2つのUDPポートを消費します。120以上のプロセスでは、異なるDomain ID間でポート衝突が発生する可能性があります。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - About Domain ID',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Domain-ID.html'
  },

  // ============================================
  // 実装・ベストプラクティス（Implementation & Best Practices）
  // ============================================
  {
    id: 'impl-001',
    type: 'choice',
    category: 'client-libraries',
    question: 'パラメータを宣言する際にDescriptorを使用する利点は何ですか？',
    options: [
      'パフォーマンスの向上',
      '説明文、型情報、制約条件を追加でき、ドキュメント化と検証が可能',
      'メモリ使用量の削減',
      'ネットワーク通信の最適化'
    ],
    correctIndex: 1,
    explanation: 'ParameterDescriptorを使用すると、パラメータに説明文、読み取り専用フラグ、値の範囲制約などを追加できます。これによりros2 param describeで情報を取得でき、不正な値の設定を防止できます。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - Using Parameters',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Beginner-Client-Libraries/Using-Parameters-In-A-Class-CPP.html'
  },
  {
    id: 'impl-002',
    type: 'choice',
    category: 'build-system',
    question: 'ament_cmakeでライブラリの依存関係をリンクする推奨方法はどれですか？',
    options: [
      'target_link_libraries(target dependency)',
      'ament_target_dependencies(target PUBLIC dependency)',
      'link_libraries(dependency)',
      'add_dependencies(target dependency)'
    ],
    correctIndex: 1,
    explanation: 'ament_target_dependenciesはROS 2パッケージの依存関係を適切に処理するament_cmakeマクロです。インクルードディレクトリやリンクライブラリを自動的に設定します。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - ament_cmake',
    sourceUrl: 'https://docs.ros.org/en/jazzy/How-To-Guides/Ament-CMake-Documentation.html'
  },
  {
    id: 'impl-003',
    type: 'choice',
    category: 'build-system',
    question: 'CMakeLists.txtでament_package()を呼び出す適切なタイミングはいつですか？',
    options: [
      'ファイルの先頭',
      'find_packageの直後',
      'ファイルの最後（他のすべてのコマンドの後）',
      'install()の直前'
    ],
    correctIndex: 2,
    explanation: 'ament_package()はCMakeLists.txtの最後に呼び出す必要があります。ファイル全体の情報を収集するため、他のすべてのコマンドの後に配置します。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - ament_cmake',
    sourceUrl: 'https://docs.ros.org/en/jazzy/How-To-Guides/Ament-CMake-Documentation.html'
  },
  {
    id: 'impl-004',
    type: 'choice',
    category: 'build-system',
    question: 'カスタムインターフェース（msg/srv）を定義するパッケージで必要なpackage.xmlの依存関係はどれですか？',
    options: [
      'rclcpp',
      'rosidl_default_generators（buildtool_depend）とrosidl_default_runtime（exec_depend）',
      'ament_cmake',
      'std_msgs'
    ],
    correctIndex: 1,
    explanation: 'カスタムインターフェースにはrosidl_default_generators（ビルド時）とrosidl_default_runtime（実行時）が必要です。また、rosidl_interface_packagesグループへの登録も必要です。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - Custom Interfaces',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Beginner-Client-Libraries/Custom-ROS2-Interfaces.html'
  },
  {
    id: 'impl-005',
    type: 'fill-blank',
    category: 'build-system',
    question: 'カスタムメッセージをビルドするCMake関数は rosidl_generate_interfaces() です。この関数に渡すターゲット名は通常${___}です。',
    blanks: ['PROJECT_NAME'],
    acceptableAnswers: [['PROJECT_NAME', 'project_name']],
    explanation: 'rosidl_generate_interfaces(${PROJECT_NAME} ...)でインターフェースを生成します。PROJECT_NAMEはCMakeのproject()で設定されたプロジェクト名です。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - Custom Interfaces',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Beginner-Client-Libraries/Custom-ROS2-Interfaces.html'
  },
  {
    id: 'impl-006',
    type: 'choice',
    category: 'client-libraries',
    question: 'ノード引数で名前空間を変更する正しい構文はどれですか？',
    options: [
      '--ros-args --namespace /my_ns',
      '--ros-args -r __ns:=/my_ns',
      '--ros-args -n /my_ns',
      '--ros-args --ns=/my_ns'
    ],
    correctIndex: 1,
    explanation: '-r __ns:=/my_nsでノードの名前空間を変更できます。名前空間は/で始まる必要があります。同様に__node:=でノード名も変更可能です。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - Node arguments',
    sourceUrl: 'https://docs.ros.org/en/jazzy/How-To-Guides/Node-arguments.html'
  },
  {
    id: 'impl-007',
    type: 'choice',
    category: 'tools',
    question: 'ロギングレベルをノードごとに設定するコマンドライン引数はどれですか？',
    options: [
      '--ros-args --log-level DEBUG',
      '--ros-args --log-level node_name:=DEBUG',
      '--ros-args -l DEBUG',
      '--ros-args --debug'
    ],
    correctIndex: 1,
    explanation: '--ros-args --log-level node_name:=DEBUGでノードごとにログレベルを設定できます。ノード名を省略すると全体のデフォルトレベルになります。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - About Logging',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Logging.html'
  },
  {
    id: 'impl-008',
    type: 'choice',
    category: 'tools',
    question: 'ログ出力のフォーマットを変更する環境変数はどれですか？',
    options: [
      'ROS_LOG_FORMAT',
      'RCUTILS_CONSOLE_OUTPUT_FORMAT',
      'ROS_LOGGING_FORMAT',
      'RCLCPP_LOG_FORMAT'
    ],
    correctIndex: 1,
    explanation: 'RCUTILS_CONSOLE_OUTPUT_FORMATでログフォーマットをカスタマイズできます。{severity}、{name}、{message}、{time}、{line_number}などのフィールドが使用可能です。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - About Logging',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Logging.html'
  },
  {
    id: 'impl-009',
    type: 'choice',
    category: 'client-libraries',
    question: 'rclcppのロギングマクロで、一定時間ごとにのみ出力するものはどれですか？',
    options: [
      'RCLCPP_INFO_ONCE',
      'RCLCPP_INFO_THROTTLE',
      'RCLCPP_INFO_PERIODIC',
      'RCLCPP_INFO_INTERVAL'
    ],
    correctIndex: 1,
    explanation: 'RCLCPP_INFO_THROTTLE(logger, clock, duration_ms, ...)で指定した間隔でのみログを出力します。高頻度のループ内での過剰なログ出力を防ぐのに有用です。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - About Logging',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Logging.html'
  },
  {
    id: 'impl-010',
    type: 'choice',
    category: 'client-libraries',
    question: 'サービスファイル（.srv）でリクエストとレスポンスを区切る記号は何ですか？',
    options: [
      '===',
      '---',
      '###',
      '***'
    ],
    correctIndex: 1,
    explanation: '.srvファイルでは---（3つのダッシュ）でリクエスト部分とレスポンス部分を区切ります。上部がリクエスト、下部がレスポンスのフィールド定義です。',
    difficulty: 'easy',
    source: 'ROS 2 Documentation - Custom Interfaces',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Beginner-Client-Libraries/Custom-ROS2-Interfaces.html'
  },
  {
    id: 'impl-011',
    type: 'choice',
    category: 'tools',
    question: 'Launchファイルの3つのサポート形式として正しいものはどれですか？',
    options: [
      'Python、C++、Bash',
      'Python、XML、YAML',
      'Python、JSON、TOML',
      'XML、JSON、INI'
    ],
    correctIndex: 1,
    explanation: 'ROS 2のLaunchファイルはPython、XML、YAMLの3形式をサポートしています。Pythonが最も柔軟で、XML/YAMLはより宣言的です。',
    difficulty: 'easy',
    source: 'ROS 2 Documentation - Launch file formats',
    sourceUrl: 'https://docs.ros.org/en/jazzy/How-To-Guides/Launch-file-different-formats.html'
  },
  {
    id: 'impl-012',
    type: 'choice',
    category: 'tools',
    question: 'PythonのLaunchファイルで必ず定義する必要がある関数は何ですか？',
    options: [
      'main()',
      'launch()',
      'generate_launch_description()',
      'create_launch()'
    ],
    correctIndex: 2,
    explanation: 'PythonのLaunchファイルはgenerate_launch_description()関数を定義し、LaunchDescriptionオブジェクトを返す必要があります。',
    difficulty: 'easy',
    source: 'ROS 2 Documentation - Launch file formats',
    sourceUrl: 'https://docs.ros.org/en/jazzy/How-To-Guides/Launch-file-different-formats.html'
  },
  {
    id: 'impl-013',
    type: 'choice',
    category: 'tools',
    question: 'Launchファイルでノードのパラメータをファイルから読み込む方法はどれですか？',
    options: [
      'parameters=[yaml_file_path]ではなくparameters=[LaunchConfiguration()]を使用',
      'parameters=[yaml_file_path]でYAMLファイルパスを直接指定',
      'param_file=yaml_file_pathを使用',
      'config=yaml_file_pathを使用'
    ],
    correctIndex: 1,
    explanation: 'Nodeアクションのparameters引数にYAMLファイルパスを含むリストを渡すことで、パラメータファイルからパラメータを読み込めます。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - Launch',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Intermediate/Launch/Launch-Main.html'
  },
  {
    id: 'impl-014',
    type: 'choice',
    category: 'tf2-urdf',
    question: 'tf2のTransformBroadcasterとStaticTransformBroadcasterの使い分けとして正しいものはどれですか？',
    options: [
      'StaticはC++用、動的はPython用',
      'Staticは固定フレーム用、動的は時間変化するフレーム用',
      'Staticは高速、動的は低速',
      'Staticはローカル用、動的はネットワーク用'
    ],
    correctIndex: 1,
    explanation: 'StaticTransformBroadcasterは時間変化しない固定のフレーム関係（センサー取り付け位置など）に、TransformBroadcasterは動的に変化するフレーム（ロボットの姿勢など）に使用します。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - tf2',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Intermediate/Tf2/Tf2-Main.html'
  },
  {
    id: 'impl-015',
    type: 'choice',
    category: 'tf2-urdf',
    question: 'tf2でフレーム変換をルックアップする際、時間を指定する理由は何ですか？',
    options: [
      'パフォーマンス最適化のため',
      'tf2は変換履歴を保持しており、過去の特定時点での変換を取得可能',
      'メモリ管理のため',
      'ネットワーク同期のため'
    ],
    correctIndex: 1,
    explanation: 'tf2は変換の履歴を保持しているため、特定の過去時点での変換をルックアップできます。これはセンサーデータのタイムスタンプに合わせた変換取得に重要です。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - tf2',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Intermediate/Tf2/Tf2-Main.html'
  },
  {
    id: 'impl-016',
    type: 'fill-blank',
    category: 'tools',
    question: 'rosbag2でトピックを記録するコマンドは ros2 bag ___ です。',
    blanks: ['record'],
    acceptableAnswers: [['record', 'Record']],
    explanation: 'ros2 bag recordでトピックデータを記録します。-aオプションで全トピック、または特定のトピック名を指定して記録できます。',
    difficulty: 'easy',
    source: 'ROS 2 Documentation - Recording and playing back data',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Beginner-CLI-Tools/Recording-And-Playing-Back-Data.html'
  },
  {
    id: 'impl-017',
    type: 'choice',
    category: 'tools',
    question: 'rosbag2の再生時にQoSをオーバーライドする方法はどれですか？',
    options: [
      '--qos オプションで直接指定',
      '--qos-profile-overrides-path でYAMLファイルを指定',
      '--override-qos で変更',
      'QoSオーバーライドは不可能'
    ],
    correctIndex: 1,
    explanation: '--qos-profile-overrides-pathオプションでYAMLファイルを指定し、トピックごとのQoS設定をオーバーライドできます。記録時と再生時の両方で使用可能です。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - Overriding QoS Policies',
    sourceUrl: 'https://docs.ros.org/en/jazzy/How-To-Guides/Overriding-QoS-Policies-For-Recording-And-Playback.html'
  },
  {
    id: 'impl-018',
    type: 'choice',
    category: 'client-libraries',
    question: 'Action Clientで非同期にゴールを送信するメソッドは何ですか？',
    options: [
      'send_goal()',
      'async_send_goal()',
      'submit_goal()',
      'request_goal()'
    ],
    correctIndex: 1,
    explanation: 'async_send_goal()で非同期にゴールを送信し、コールバックでゴール応答、フィードバック、結果を受け取ります。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - Writing an Action Server',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Intermediate/Writing-an-Action-Server-Client/Cpp.html'
  },
  {
    id: 'impl-019',
    type: 'choice',
    category: 'client-libraries',
    question: 'Action Serverでゴールのキャンセルをチェックするメソッドは何ですか？',
    options: [
      'is_canceled()',
      'is_canceling()',
      'check_cancel()',
      'goal_canceled()'
    ],
    correctIndex: 1,
    explanation: 'is_canceling()でゴールのキャンセルリクエストをチェックします。trueの場合、処理を中断してcanceled()で結果を返します。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - Writing an Action Server',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Intermediate/Writing-an-Action-Server-Client/Cpp.html'
  },
  {
    id: 'impl-020',
    type: 'choice',
    category: 'tools',
    question: 'Launchイベントハンドラで、プロセス終了時にシャットダウンをトリガーするイベントはどれですか？',
    options: [
      'OnProcessStart',
      'OnProcessExit',
      'OnExecutionComplete',
      'OnProcessIO'
    ],
    correctIndex: 1,
    explanation: 'OnProcessExitでプロセス終了を検知し、EmitEvent(Shutdown())でLaunchシステム全体のシャットダウンをトリガーできます。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - Using Event Handlers',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Intermediate/Launch/Using-Event-Handlers.html'
  },
  {
    id: 'impl-021',
    type: 'choice',
    category: 'tools',
    question: 'Launchファイルで遅延実行を実現するアクションは何ですか？',
    options: [
      'DelayAction',
      'TimerAction',
      'SleepAction',
      'WaitAction'
    ],
    correctIndex: 1,
    explanation: 'TimerActionで指定した時間後にアクションを実行できます。OnExecutionCompleteと組み合わせて、処理完了後の遅延実行に使用できます。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - Using Event Handlers',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Intermediate/Launch/Using-Event-Handlers.html'
  },
  {
    id: 'impl-022',
    type: 'choice',
    category: 'client-libraries',
    question: 'パラメータを実行時に変更した際にコールバックを受け取るには何を使用しますか？',
    options: [
      'parameter_callback',
      'add_on_set_parameters_callback',
      'on_parameter_change',
      'register_param_callback'
    ],
    correctIndex: 1,
    explanation: 'add_on_set_parameters_callbackでパラメータ変更時のコールバックを登録できます。コールバックでは変更の受け入れ/拒否を制御できます。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - Using Parameters',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Beginner-Client-Libraries/Using-Parameters-In-A-Class-CPP.html'
  },
  {
    id: 'impl-023',
    type: 'choice',
    category: 'build-system',
    question: 'colcon buildで特定のパッケージのみをビルドするオプションは何ですか？',
    options: [
      '--package-select',
      '--packages-select',
      '--only',
      '--target'
    ],
    correctIndex: 1,
    explanation: '--packages-selectオプションで特定のパッケージのみをビルドできます。複数指定も可能です。',
    difficulty: 'easy',
    source: 'ROS 2 Documentation - Colcon Tutorial',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Beginner-Client-Libraries/Colcon-Tutorial.html'
  },
  {
    id: 'impl-024',
    type: 'choice',
    category: 'build-system',
    question: 'colcon buildでシンボリックリンクインストールを有効にするオプションは何ですか？',
    options: [
      '--symlink',
      '--symlink-install',
      '--link-install',
      '--soft-link'
    ],
    correctIndex: 1,
    explanation: '--symlink-installでPythonファイルやリソースファイルをシンボリックリンクとしてインストールします。ファイル変更時の再ビルドが不要になります。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - Colcon Tutorial',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Beginner-Client-Libraries/Colcon-Tutorial.html'
  },
  {
    id: 'impl-025',
    type: 'choice',
    category: 'build-system',
    question: 'rosdepで依存関係をインストールするコマンドはどれですか？',
    options: [
      'rosdep install --from-src',
      'rosdep install --from-paths src --ignore-src -y',
      'rosdep install --all',
      'rosdep install src/'
    ],
    correctIndex: 1,
    explanation: 'rosdep install --from-paths src --ignore-src -yでsrcディレクトリ内のパッケージの依存関係をインストールします。--ignore-srcでワークスペース内のパッケージは除外します。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - Creating a Workspace',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Beginner-Client-Libraries/Creating-A-Workspace/Creating-A-Workspace.html'
  },

  // ============================================
  // テスト・品質保証（Testing & Quality Assurance）
  // ============================================
  {
    id: 'test-001',
    type: 'choice',
    category: 'build-system',
    question: 'ROS 2のC++ユニットテストで使用される標準的なテストフレームワークはどれですか？',
    options: [
      'Boost.Test',
      'Catch2',
      'GTest (Google Test)',
      'CppUnit'
    ],
    correctIndex: 2,
    explanation: 'ROS 2ではGTest（Google Test）が標準的なC++ユニットテストフレームワークとして使用されています。ament_add_gtestマクロで簡単に統合できます。',
    difficulty: 'easy',
    source: 'ROS 2 Documentation - Testing',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Intermediate/Testing/Testing-Main.html'
  },
  {
    id: 'test-002',
    type: 'choice',
    category: 'build-system',
    question: 'ROS 2の統合テストで使用されるパッケージは何ですか？',
    options: [
      'rostest',
      'launch_testing',
      'ros2_test',
      'integration_test'
    ],
    correctIndex: 1,
    explanation: 'launch_testingパッケージは、複数ノードを含む統合テストを実行するためのフレームワークを提供します。Launchファイルを拡張してテストを記述します。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - Integration Testing',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Intermediate/Testing/Integration.html'
  },
  {
    id: 'test-003',
    type: 'choice',
    category: 'build-system',
    question: 'launch_testingでテストの分離を確保するために使用されるメカニズムは何ですか？',
    options: [
      'Dockerコンテナ',
      'ユニークなROS_DOMAIN_IDの自動割り当て',
      'プロセスサンドボックス',
      '仮想ネットワーク'
    ],
    correctIndex: 1,
    explanation: 'launch_testingはrun_test_isolated.pyランナーを使用し、各テストにユニークなROS_DOMAIN_IDを割り当てることで、並列実行時のノード間干渉を防ぎます。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - Integration Testing',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Intermediate/Testing/Integration.html'
  },
  {
    id: 'test-004',
    type: 'choice',
    category: 'build-system',
    question: 'launch_testingでノード終了後のアサーションを行うテストに使用するデコレータは何ですか？',
    options: [
      '@unittest.post_test',
      '@launch_testing.post_shutdown_test()',
      '@after_nodes_shutdown',
      '@teardown_test'
    ],
    correctIndex: 1,
    explanation: '@launch_testing.post_shutdown_test()デコレータを使用して、ノード終了後に実行されるテストクラスを定義します。終了コードの検証などに使用します。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - Integration Testing',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Intermediate/Testing/Integration.html'
  },
  {
    id: 'test-005',
    type: 'choice',
    category: 'build-system',
    question: 'CMakeLists.txtでテストコードを条件付きで含めるための構文は何ですか？',
    options: [
      'if(TESTING)',
      'if(BUILD_TESTING)',
      'if(ENABLE_TESTS)',
      'if(ROS_TEST)'
    ],
    correctIndex: 1,
    explanation: 'if(BUILD_TESTING)ブロック内にテスト関連のコードを記述します。これによりテストを無効化してビルドすることも可能になります。',
    difficulty: 'easy',
    source: 'ROS 2 Documentation - ament_cmake',
    sourceUrl: 'https://docs.ros.org/en/jazzy/How-To-Guides/Ament-CMake-Documentation.html'
  },
  {
    id: 'test-006',
    type: 'choice',
    category: 'build-system',
    question: 'ament_lintで自動的にリンターテストを追加するマクロは何ですか？',
    options: [
      'ament_add_linters()',
      'ament_lint_auto_find_test_dependencies()',
      'ament_enable_linting()',
      'ament_lint_all()'
    ],
    correctIndex: 1,
    explanation: 'ament_lint_auto_find_test_dependencies()はpackage.xmlのtest依存関係を検査し、対応するリンターテストを自動的に追加します。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - ament_cmake',
    sourceUrl: 'https://docs.ros.org/en/jazzy/How-To-Guides/Ament-CMake-Documentation.html'
  },
  {
    id: 'test-007',
    type: 'choice',
    category: 'build-system',
    question: '自動テストがROS 2開発において重要な理由として、ドキュメントに記載されていないものはどれですか？',
    options: [
      '変更がバグを導入していないことを確認できる',
      'リファクタリング時の安全性を確保できる',
      'テストがドキュメントとして機能する',
      'ビルド時間を短縮できる'
    ],
    correctIndex: 3,
    explanation: 'テストはビルド時間を短縮するものではありません。むしろCIのランタイムは増加しますが、変更の信頼性確認、リファクタリングの安全性、開発者間のドキュメント機能など多くの利点があります。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - Testing',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Intermediate/Testing/Testing-Main.html'
  },
  {
    id: 'test-008',
    type: 'fill-blank',
    category: 'build-system',
    question: 'colconでテストを実行するコマンドは colcon ___ です。',
    blanks: ['test'],
    acceptableAnswers: [['test', 'Test']],
    explanation: 'colcon testでワークスペース内のすべてのテストを実行します。特定のパッケージのみテストする場合は--packages-selectを使用します。',
    difficulty: 'easy',
    source: 'ROS 2 Documentation - Colcon Tutorial',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Beginner-Client-Libraries/Colcon-Tutorial.html'
  },
  {
    id: 'test-009',
    type: 'choice',
    category: 'build-system',
    question: 'colconでテスト結果を表示するコマンドは何ですか？',
    options: [
      'colcon test-results',
      'colcon test-result',
      'colcon results',
      'colcon show-tests'
    ],
    correctIndex: 1,
    explanation: 'colcon test-resultでテスト結果のサマリーを表示します。--verboseオプションで詳細な結果を確認できます。',
    difficulty: 'easy',
    source: 'ROS 2 Documentation - Colcon Tutorial',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Beginner-Client-Libraries/Colcon-Tutorial.html'
  },
  {
    id: 'test-010',
    type: 'choice',
    category: 'build-system',
    question: 'launch_testingのアクティブテストでrclpyを使用する際の推奨事項は何ですか？',
    options: [
      'spin()を使用してメッセージを待つ',
      'spin_once()を使用してテストの応答性を維持する',
      'spin_until_complete()を使用する',
      'spin()は使用しない'
    ],
    correctIndex: 1,
    explanation: 'アクティブテストではspin_once()を使用して、テストの応答性を維持しながらメッセージを処理します。ブロッキングするspin()は避けるべきです。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - Integration Testing',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Intermediate/Testing/Integration.html'
  },
  {
    id: 'test-011',
    type: 'choice',
    category: 'build-system',
    question: 'CMakeLists.txtでGTestを追加するament_cmakeマクロは何ですか？',
    options: [
      'add_gtest()',
      'ament_add_gtest()',
      'ament_gtest()',
      'cmake_add_gtest()'
    ],
    correctIndex: 1,
    explanation: 'ament_add_gtest()マクロでGTestベースのテスト実行ファイルを追加します。依存関係のリンクも自動的に行われます。',
    difficulty: 'easy',
    source: 'ROS 2 Documentation - ament_cmake',
    sourceUrl: 'https://docs.ros.org/en/jazzy/How-To-Guides/Ament-CMake-Documentation.html'
  },
  {
    id: 'test-012',
    type: 'choice',
    category: 'build-system',
    question: 'launch_testingでproc_outputパラメータの用途は何ですか？',
    options: [
      'テスト結果を出力する',
      'ノードのstdout/stderrにアクセスして検証する',
      'ログファイルに出力する',
      'テストのタイムアウトを設定する'
    ],
    correctIndex: 1,
    explanation: 'proc_outputパラメータを使用して、起動されたノードのstdout/stderrストリームにアクセスし、出力内容を検証できます。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - Integration Testing',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Intermediate/Testing/Integration.html'
  },
  {
    id: 'test-013',
    type: 'choice',
    category: 'build-system',
    question: 'テストで「バグ修正前にテストを作成する」ことが推奨される理由は何ですか？',
    options: [
      'コードカバレッジを上げるため',
      'バグを確実に再現し、修正後のリグレッションを防ぐため',
      'ドキュメントを作成するため',
      'CIを高速化するため'
    ],
    correctIndex: 1,
    explanation: 'バグ修正前にテストを作成することで、バグを確実に再現でき、修正が正しいことを確認でき、将来のリグレッションを防止できます。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - Testing',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Intermediate/Testing/Testing-Main.html'
  },
  {
    id: 'test-014',
    type: 'choice',
    category: 'build-system',
    question: 'launch_testingで使用されるgenerate_test_description()関数の役割は何ですか？',
    options: [
      'テストケースを生成する',
      'テスト対象のノードとテスト開始条件を記述する',
      'テスト結果を記述する',
      'テストのタイムアウトを設定する'
    ],
    correctIndex: 1,
    explanation: 'generate_test_description()は通常のLaunchファイルのgenerate_launch_description()に相当し、テスト対象のノードと、テスト開始のトリガー条件を記述します。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - Integration Testing',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Intermediate/Testing/Integration.html'
  },
  {
    id: 'test-015',
    type: 'choice',
    category: 'build-system',
    question: 'launch_testingの出力フォーマットとして使用されるのはどれですか？',
    options: [
      'JSON',
      'JUnit/XUnit XML',
      'HTML',
      'Markdown'
    ],
    correctIndex: 1,
    explanation: 'launch_testingはJUnit/XUnit形式のXMLファイルを出力します。これは標準的なCI/CDツールと互換性があります。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - Integration Testing',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Intermediate/Testing/Integration.html'
  },
  {
    id: 'test-016',
    type: 'choice',
    category: 'build-system',
    question: 'CMakeLists.txtでadd_launch_testを使用する際に必要なランナーは何ですか？',
    options: [
      'python3',
      'run_test.py',
      'run_test_isolated.py',
      'launch_test.py'
    ],
    correctIndex: 2,
    explanation: 'run_test_isolated.pyランナーを使用してテストを登録します。これによりテスト間の分離が確保されます。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - Integration Testing',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Intermediate/Testing/Integration.html'
  },
  {
    id: 'test-017',
    type: 'choice',
    category: 'build-system',
    question: 'assertExitCodes()の用途として正しいものはどれですか？',
    options: [
      'テストケースの終了コードを確認する',
      '起動されたプロセスが期待される終了コードで終了したことを確認する',
      'テスト全体の成功/失敗を判定する',
      'エラーメッセージを出力する'
    ],
    correctIndex: 1,
    explanation: 'assertExitCodes()はpost-shutdownテストで使用し、起動されたプロセスが期待される終了コード（通常は0）で終了したことを確認します。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - Integration Testing',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Intermediate/Testing/Integration.html'
  },
  {
    id: 'test-018',
    type: 'choice',
    category: 'build-system',
    question: 'テストがROS 2の相互依存パッケージエコシステムで重要な理由は何ですか？',
    options: [
      'パッケージサイズを削減するため',
      '上流パッケージの変更による下流への影響を検出できるため',
      'ドキュメントを自動生成するため',
      'コンパイル時間を短縮するため'
    ],
    correctIndex: 1,
    explanation: 'ROS 2は相互依存するパッケージのエコシステムであり、テストにより上流パッケージの変更が下流パッケージに問題を引き起こしていないかを確認できます。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - Testing',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Intermediate/Testing/Testing-Main.html'
  },
  {
    id: 'test-019',
    type: 'choice',
    category: 'build-system',
    question: 'launch_testingでsetUp/tearDownとsetUpClass/tearDownClassの違いは何ですか？',
    options: [
      '前者はPython用、後者はC++用',
      'setUp/tearDownは各テストメソッドごと、setUpClass/tearDownClassはクラス全体で1回実行',
      'setUp/tearDownは並列実行用',
      '機能に違いはない'
    ],
    correctIndex: 1,
    explanation: 'setUp/tearDownは各テストメソッドの前後に実行され、setUpClass/tearDownClassはテストクラス全体の最初と最後に1回だけ実行されます。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - Integration Testing',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Intermediate/Testing/Integration.html'
  },
  {
    id: 'test-020',
    type: 'choice',
    category: 'build-system',
    question: 'テストの開発コストとして挙げられていないものはどれですか？',
    options: [
      'テスト自体の開発工数',
      '設計変更時のテストメンテナンス',
      'CIサーバーの実行時間増加',
      'テストによる機能制限'
    ],
    correctIndex: 3,
    explanation: 'テストのトレードオフとして、開発工数、設計変更時のメンテナンス、CI実行時間の増加が挙げられていますが、テストが機能を制限することはありません。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - Testing',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Intermediate/Testing/Testing-Main.html'
  },

  // ============================================
  // デバッグ・プロファイリング（Debugging & Profiling）
  // ============================================
  {
    id: 'debug-001',
    type: 'choice',
    category: 'tools',
    question: 'トピックの通信状況（パブリッシャー数、サブスクライバー数、QoS）を確認するコマンドは何ですか？',
    options: [
      'ros2 topic list',
      'ros2 topic info <topic_name> --verbose',
      'ros2 topic status <topic_name>',
      'ros2 topic debug <topic_name>'
    ],
    correctIndex: 1,
    explanation: 'ros2 topic info --verboseでトピックの詳細情報（パブリッシャー/サブスクライバー数、各エンドポイントのQoS設定など）を確認できます。',
    difficulty: 'easy',
    source: 'ROS 2 Documentation - CLI Tools',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Beginner-CLI-Tools/Understanding-ROS2-Topics.html'
  },
  {
    id: 'debug-002',
    type: 'choice',
    category: 'tools',
    question: 'ノードのグラフ構造を可視化するrqtツールは何ですか？',
    options: [
      'rqt_graph',
      'rqt_node',
      'rqt_topic',
      'rqt_visualize'
    ],
    correctIndex: 0,
    explanation: 'rqt_graphはノード間のトピック接続を可視化するツールです。システムの通信構造を理解するのに役立ちます。',
    difficulty: 'easy',
    source: 'ROS 2 Documentation - rqt',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Beginner-CLI-Tools/Understanding-ROS2-Topics.html'
  },
  {
    id: 'debug-003',
    type: 'choice',
    category: 'tools',
    question: 'トピックの発行頻度（Hz）を確認するコマンドは何ですか？',
    options: [
      'ros2 topic info',
      'ros2 topic hz <topic_name>',
      'ros2 topic rate <topic_name>',
      'ros2 topic freq <topic_name>'
    ],
    correctIndex: 1,
    explanation: 'ros2 topic hzでトピックの発行頻度を測定できます。期待される頻度と実際の頻度を比較してパフォーマンス問題を特定できます。',
    difficulty: 'easy',
    source: 'ROS 2 Documentation - CLI Tools',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Beginner-CLI-Tools/Understanding-ROS2-Topics.html'
  },
  {
    id: 'debug-004',
    type: 'choice',
    category: 'tf2-urdf',
    question: 'tf2のフレームツリーを可視化するコマンドは何ですか？',
    options: [
      'ros2 run tf2_tools view_frames',
      'ros2 tf2 tree',
      'ros2 run tf2_ros tf2_monitor',
      'ros2 tf2 visualize'
    ],
    correctIndex: 0,
    explanation: 'ros2 run tf2_tools view_framesでフレームツリーをPDFファイルとして出力できます。フレーム間の関係や更新頻度を確認できます。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - tf2',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Intermediate/Tf2/Tf2-Main.html'
  },
  {
    id: 'debug-005',
    type: 'choice',
    category: 'tf2-urdf',
    question: 'tf2でフレーム変換のエラーをデバッグする際、確認すべき一般的な問題は何ですか？',
    options: [
      'メモリ不足',
      'フレームが存在しない、変換が古い、ツリーが切断されている',
      'CPU使用率が高い',
      'ネットワーク遅延'
    ],
    correctIndex: 1,
    explanation: 'tf2のデバッグでは、要求されたフレームが存在するか、変換データが最新か（タイムスタンプ）、フレームツリーが切断されていないかを確認します。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - tf2',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Intermediate/Tf2/Tf2-Main.html'
  },
  {
    id: 'debug-006',
    type: 'choice',
    category: 'communication',
    question: 'QoS互換性の問題をデバッグする方法として正しいものはどれですか？',
    options: [
      'ros2 topic echo --qos-check',
      'ros2 topic info --verbose でQoS設定を確認し、互換性をチェック',
      'ros2 qos debug',
      'rqt_qos'
    ],
    correctIndex: 1,
    explanation: 'ros2 topic info --verboseで各パブリッシャー/サブスクライバーのQoS設定を確認し、互換性の問題（Reliable vs Best effortなど）を特定できます。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - About QoS',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Quality-of-Service-Settings.html'
  },
  {
    id: 'debug-007',
    type: 'choice',
    category: 'tools',
    question: 'ログをファイルに出力するための環境変数は何ですか？',
    options: [
      'ROS_LOG_FILE',
      'ROS_LOG_DIR',
      'RCUTILS_LOG_DIR',
      'ROS_LOGGING_PATH'
    ],
    correctIndex: 1,
    explanation: 'ROS_LOG_DIR環境変数でログファイルの出力ディレクトリを指定できます。デフォルトでは~/.ros/log/に出力されます。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - About Logging',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Logging.html'
  },
  {
    id: 'debug-008',
    type: 'choice',
    category: 'tools',
    question: 'ノードが使用しているQoSイベントコールバックで検出できるものはどれですか？',
    options: [
      'ネットワーク遅延',
      'Deadline違反、Liveliness変更、QoS非互換',
      'メモリリーク',
      'CPUオーバーロード'
    ],
    correctIndex: 1,
    explanation: 'QoSイベントコールバックでDeadline違反（期待間隔内にメッセージがない）、Liveliness変更（パブリッシャーの生存状態変化）、QoS非互換を検出できます。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - About QoS',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Quality-of-Service-Settings.html'
  },
  {
    id: 'debug-009',
    type: 'fill-blank',
    category: 'tools',
    question: 'ノードの詳細情報（サブスクリプション、パブリッシャー、サービス）を表示するコマンドは ros2 node ___ <node_name> です。',
    blanks: ['info'],
    acceptableAnswers: [['info', 'Info']],
    explanation: 'ros2 node infoでノードのサブスクリプション、パブリッシャー、サービスサーバー/クライアント、アクションサーバー/クライアントの一覧を表示できます。',
    difficulty: 'easy',
    source: 'ROS 2 Documentation - CLI Tools',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Beginner-CLI-Tools/Understanding-ROS2-Nodes.html'
  },
  {
    id: 'debug-010',
    type: 'choice',
    category: 'tools',
    question: 'サービスを手動で呼び出してテストするコマンドは何ですか？',
    options: [
      'ros2 service call <service_name> <service_type> <arguments>',
      'ros2 service invoke <service_name> <arguments>',
      'ros2 service test <service_name>',
      'ros2 service request <service_name>'
    ],
    correctIndex: 0,
    explanation: 'ros2 service callでサービスを手動で呼び出せます。引数はYAML形式で指定します。デバッグやテストに便利です。',
    difficulty: 'easy',
    source: 'ROS 2 Documentation - CLI Tools',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Beginner-CLI-Tools/Understanding-ROS2-Services.html'
  },
  {
    id: 'debug-011',
    type: 'choice',
    category: 'tools',
    question: 'アクションのゴールを送信してテストするコマンドは何ですか？',
    options: [
      'ros2 action call',
      'ros2 action send_goal <action_name> <action_type> <goal>',
      'ros2 action test',
      'ros2 action invoke'
    ],
    correctIndex: 1,
    explanation: 'ros2 action send_goalでアクションゴールを送信できます。--feedbackオプションでフィードバックも表示できます。',
    difficulty: 'easy',
    source: 'ROS 2 Documentation - CLI Tools',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Beginner-CLI-Tools/Understanding-ROS2-Actions.html'
  },
  {
    id: 'debug-012',
    type: 'choice',
    category: 'tools',
    question: 'パラメータの説明を表示するコマンドは何ですか？',
    options: [
      'ros2 param info',
      'ros2 param describe <node_name> <param_name>',
      'ros2 param help',
      'ros2 param details'
    ],
    correctIndex: 1,
    explanation: 'ros2 param describeでパラメータの型、説明、制約条件などの詳細情報を表示できます。ParameterDescriptorで設定された情報が表示されます。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - CLI Tools',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Beginner-CLI-Tools/Understanding-ROS2-Parameters.html'
  },
  {
    id: 'debug-013',
    type: 'choice',
    category: 'communication',
    question: '異なるDomain IDのノードが通信できない場合の原因として正しいものはどれですか？',
    options: [
      'メッセージ型が異なる',
      'Domain IDが異なるとDDSが異なるUDPポートを使用し、相互に発見できない',
      'QoS設定が異なる',
      'ノード名が重複している'
    ],
    correctIndex: 1,
    explanation: 'ROS_DOMAIN_IDが異なるとDDSは異なるUDPポートセットを使用するため、ノードは相互に発見できず通信できません。これは意図的な分離メカニズムです。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - About Domain ID',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Domain-ID.html'
  },
  {
    id: 'debug-014',
    type: 'choice',
    category: 'tools',
    question: 'インターフェース（msg/srv/action）の定義を表示するコマンドは何ですか？',
    options: [
      'ros2 interface show <interface_name>',
      'ros2 msg show <message_name>',
      'ros2 type show <type_name>',
      'ros2 describe <interface_name>'
    ],
    correctIndex: 0,
    explanation: 'ros2 interface showでメッセージ、サービス、アクションの定義を表示できます。フィールド名と型を確認するのに便利です。',
    difficulty: 'easy',
    source: 'ROS 2 Documentation - CLI Tools',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Beginner-CLI-Tools/Understanding-ROS2-Topics.html'
  },
  {
    id: 'debug-015',
    type: 'choice',
    category: 'tools',
    question: 'ログ出力を標準出力（stdout）に変更する環境変数は何ですか？',
    options: [
      'ROS_LOG_STDOUT=1',
      'RCUTILS_LOGGING_USE_STDOUT=1',
      'ROS_OUTPUT_STDOUT=1',
      'RCUTILS_LOG_TO_STDOUT=1'
    ],
    correctIndex: 1,
    explanation: 'RCUTILS_LOGGING_USE_STDOUT=1でログ出力先をstderr（デフォルト）からstdoutに変更できます。パイプ処理などで便利です。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - About Logging',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Logging.html'
  },

  // ============================================
  // 本番運用・デプロイ（Production & Deployment）
  // ============================================
  {
    id: 'prod-001',
    type: 'choice',
    category: 'advanced',
    question: 'SROS2でセキュリティを有効にするために必要な環境変数は何ですか？',
    options: [
      'ROS_SECURITY_ENABLE=true',
      'ROS_SECURITY_STRATEGY=Enforce と ROS_SECURITY_KEYSTORE=<path>',
      'SROS2_ENABLE=1',
      'ROS_ENCRYPTION=on'
    ],
    correctIndex: 1,
    explanation: 'ROS_SECURITY_STRATEGYをEnforceに設定し、ROS_SECURITY_KEYSTOREでキーストアのパスを指定することでセキュリティを有効にします。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - Security',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Advanced/Security/Security-Main.html'
  },
  {
    id: 'prod-002',
    type: 'choice',
    category: 'advanced',
    question: 'SROS2のキーストアに含まれるものとして正しいものはどれですか？',
    options: [
      'ソースコードのみ',
      '認証局（CA）証明書、ノードごとの証明書と鍵、アクセス権限設定',
      '設定ファイルのみ',
      'ログファイル'
    ],
    correctIndex: 1,
    explanation: 'キーストアには認証局（CA）証明書、各ノードの証明書と秘密鍵、アクセス権限を定義するガバナンスファイルとパーミッションファイルが含まれます。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - Security',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Advanced/Security/Security-Main.html'
  },
  {
    id: 'prod-003',
    type: 'choice',
    category: 'advanced',
    question: 'ライフサイクルノードを本番環境で使用する主な理由は何ですか？',
    options: [
      'パフォーマンス向上のため',
      'システム全体の確定的な起動/停止/エラー回復を実現するため',
      'メモリ使用量削減のため',
      'ネットワーク帯域節約のため'
    ],
    correctIndex: 1,
    explanation: 'ライフサイクルノードにより、複数ノードの協調的な起動順序の制御、状態監視、エラー回復が可能になり、本番環境での信頼性が向上します。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - Managed Nodes',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Lifecycle.html'
  },
  {
    id: 'prod-004',
    type: 'choice',
    category: 'advanced',
    question: '複数マシンでのROS 2通信で、同じ物理ネットワーク上の異なるロボットを分離する方法は何ですか？',
    options: [
      '異なるポート番号を使用',
      '異なるROS_DOMAIN_IDを割り当て',
      '異なるホスト名を使用',
      '異なるユーザー名を使用'
    ],
    correctIndex: 1,
    explanation: '異なるROS_DOMAIN_IDを割り当てることで、同じ物理ネットワーク上でも論理的にロボットシステムを分離できます。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - About Domain ID',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Domain-ID.html'
  },
  {
    id: 'prod-005',
    type: 'choice',
    category: 'communication',
    question: '信頼性の低いネットワーク（WiFi等）でのQoS設定として推奨されるものは何ですか？',
    options: [
      'Reliable、Keep all',
      'Best effort、小さなキューサイズ',
      'Reliable、大きなキューサイズ',
      'Best effort、Keep all'
    ],
    correctIndex: 1,
    explanation: '信頼性の低いネットワークではBest effortで最新データを優先し、小さなキューサイズで古いデータの蓄積を防ぐのが効果的です。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - About QoS',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Quality-of-Service-Settings.html'
  },
  {
    id: 'prod-006',
    type: 'choice',
    category: 'advanced',
    question: 'コンポジションを使用してパフォーマンスを最適化する理由は何ですか？',
    options: [
      'コードが少なくなる',
      'プロセス間通信のオーバーヘッドを削減し、インプロセス通信でゼロコピーが可能',
      'デバッグが容易になる',
      'セキュリティが向上する'
    ],
    correctIndex: 1,
    explanation: 'コンポジションにより複数ノードを同一プロセスで実行し、プロセス間通信のオーバーヘッドを削減できます。さらにインプロセス通信でゼロコピーも可能です。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - Composition',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Intermediate/Composition.html'
  },
  {
    id: 'prod-007',
    type: 'choice',
    category: 'tools',
    question: 'rosbag2でデータを記録する際のベストプラクティスとして正しいものはどれですか？',
    options: [
      'すべてのトピックを常に記録する',
      '必要なトピックのみを選択し、適切なQoS設定で記録する',
      'ファイルサイズを気にせず記録する',
      '圧縮は常に無効にする'
    ],
    correctIndex: 1,
    explanation: '本番環境では、必要なトピックのみを選択し、適切なQoS設定（パブリッシャーと互換性のある設定）で記録することが重要です。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - Overriding QoS Policies',
    sourceUrl: 'https://docs.ros.org/en/jazzy/How-To-Guides/Overriding-QoS-Policies-For-Recording-And-Playback.html'
  },
  {
    id: 'prod-008',
    type: 'choice',
    category: 'advanced',
    question: 'ロギングシステムが出力する3つの宛先は何ですか？',
    options: [
      'ファイル、データベース、クラウド',
      'コンソール（stderr）、ログファイル、/rosoutトピック',
      'ファイル、メモリ、ネットワーク',
      'コンソール、データベース、/diagnosticsトピック'
    ],
    correctIndex: 1,
    explanation: 'ROS 2のロギングは、コンソール（stderrがデフォルト）、ディスク上のログファイル、/rosoutトピック（ROS 2ネットワーク）の3つに出力できます。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - About Logging',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Logging.html'
  },
  {
    id: 'prod-009',
    type: 'choice',
    category: 'advanced',
    question: 'SROS2でアクセス制御を設定する目的は何ですか？',
    options: [
      'ネットワーク帯域を制限する',
      'ノードがアクセスできるトピック/サービス/アクションを制限する',
      'CPU使用率を制限する',
      'メモリ使用量を制限する'
    ],
    correctIndex: 1,
    explanation: 'アクセス制御により、各ノードがパブリッシュ/サブスクライブできるトピック、呼び出せるサービス、使用できるアクションを制限し、セキュリティを強化します。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - Security',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Advanced/Security/Security-Main.html'
  },
  {
    id: 'prod-010',
    type: 'fill-blank',
    category: 'advanced',
    question: 'ライフサイクルノードでエラーが発生した場合に遷移する状態は___です。',
    blanks: ['ErrorProcessing'],
    acceptableAnswers: [['ErrorProcessing', 'error processing', 'Error Processing']],
    explanation: 'ライフサイクルノードでトランジションコールバックがエラーを返すと、ErrorProcessing状態に遷移します。その後、システムはエラーからの回復を試みます。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - Managed Nodes',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Lifecycle.html'
  },
  {
    id: 'prod-011',
    type: 'choice',
    category: 'navigation',
    question: 'Nav2を本番環境で使用する際の重要な考慮事項は何ですか？',
    options: [
      'デフォルト設定をそのまま使用する',
      '環境に合わせたコストマップ設定、リカバリー動作の設定、適切なプランナーの選択',
      'すべてのパラメータを最大値に設定する',
      'テスト環境と同じ設定を使用する'
    ],
    correctIndex: 1,
    explanation: '本番環境では、実際の環境に合わせたコストマップパラメータ、障害物回避、リカバリー動作、プランナー/コントローラーの適切な設定が重要です。',
    difficulty: 'hard',
    source: 'Nav2 Documentation',
    sourceUrl: 'https://navigation.ros.org/'
  },
  {
    id: 'prod-012',
    type: 'choice',
    category: 'advanced',
    question: 'Launchファイルで環境変数を設定する方法は何ですか？',
    options: [
      'env={}パラメータ',
      'SetEnvironmentVariable アクション',
      'export コマンド',
      'os.environ'
    ],
    correctIndex: 1,
    explanation: 'LaunchファイルでSetEnvironmentVariableアクションを使用して、起動するプロセスの環境変数を設定できます。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - Launch',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Intermediate/Launch/Launch-Main.html'
  },
  {
    id: 'prod-013',
    type: 'choice',
    category: 'advanced',
    question: '本番環境でログレベルを適切に設定する理由は何ですか？',
    options: [
      'DEBUGを常に有効にして詳細情報を取得',
      '過度なログ出力によるパフォーマンス低下を防ぎ、必要な情報のみを記録',
      'ログを完全に無効にしてパフォーマンスを最大化',
      'すべてのノードで同じログレベルを使用'
    ],
    correctIndex: 1,
    explanation: '本番環境では、DEBUGレベルのログは過度な出力でパフォーマンスに影響するため、通常はINFO以上を使用し、必要な情報のみを記録します。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - About Logging',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Logging.html'
  },
  {
    id: 'prod-014',
    type: 'choice',
    category: 'build-system',
    question: 'colcon buildでリリースビルド（最適化有効）を行うオプションは何ですか？',
    options: [
      '--release',
      '--cmake-args -DCMAKE_BUILD_TYPE=Release',
      '--optimize',
      '--fast'
    ],
    correctIndex: 1,
    explanation: '--cmake-args -DCMAKE_BUILD_TYPE=Releaseで最適化を有効にしたリリースビルドを実行できます。本番環境向けにパフォーマンスが向上します。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - Colcon Tutorial',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Beginner-Client-Libraries/Colcon-Tutorial.html'
  },
  {
    id: 'prod-015',
    type: 'choice',
    category: 'advanced',
    question: 'ネットワークトラフィックを検査してROS 2通信を分析するツールとして挙げられているものは何ですか？',
    options: [
      'tcpdump',
      'Wireshark（SROS2ドキュメントで言及）',
      'netstat',
      'iftop'
    ],
    correctIndex: 1,
    explanation: 'SROS2のドキュメントでは、ネットワークトラフィックの検査にWiresharkの使用が言及されています。暗号化の有効性確認などに使用できます。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - Security',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Advanced/Security/Security-Main.html'
  },
  {
    id: 'prod-016',
    type: 'choice',
    category: 'advanced',
    question: 'コンポーネントをランタイムでロード/アンロードする利点は何ですか？',
    options: [
      'ビルド時間の短縮',
      'システムの再起動なしに機能の追加/削除が可能',
      'メモリ使用量の削減',
      'ネットワーク帯域の節約'
    ],
    correctIndex: 1,
    explanation: 'ランタイムコンポジションにより、システム全体を再起動することなく、動的に機能（コンポーネント）を追加/削除でき、柔軟な運用が可能になります。',
    difficulty: 'medium',
    source: 'ROS 2 Documentation - Composition',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Intermediate/Composition.html'
  },
  {
    id: 'prod-017',
    type: 'choice',
    category: 'communication',
    question: 'QoSのLifespanポリシーの目的は何ですか？',
    options: [
      'メッセージの最大サイズを設定する',
      'メッセージが有効な期間を設定し、期限切れのメッセージを破棄する',
      'ネットワークタイムアウトを設定する',
      'パブリッシャーの生存期間を設定する'
    ],
    correctIndex: 1,
    explanation: 'Lifespanはメッセージが有効な期間を設定します。期限を過ぎたメッセージは配信されずに破棄され、古いデータの配信を防ぎます。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - About QoS',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Quality-of-Service-Settings.html'
  },
  {
    id: 'prod-018',
    type: 'choice',
    category: 'advanced',
    question: 'ライフサイクルノードのFinalizedステートの特徴は何ですか？',
    options: [
      '通常の動作状態',
      'ノードが終了処理を完了し、破棄準備が整った状態',
      'エラー回復中の状態',
      '初期化前の状態'
    ],
    correctIndex: 1,
    explanation: 'Finalizedはノードが終了処理（shutdown）を完了し、破棄される準備が整った状態です。この状態からは他の状態に遷移できません。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - Managed Nodes',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Lifecycle.html'
  },
  {
    id: 'prod-019',
    type: 'choice',
    category: 'advanced',
    question: 'component_container_isolatedの特徴は何ですか？',
    options: [
      'すべてのコンポーネントが1つのスレッドを共有',
      '各コンポーネントに個別のMultiThreadedExecutorを割り当て',
      'ネットワーク分離を提供',
      'メモリ分離を提供'
    ],
    correctIndex: 1,
    explanation: 'component_container_isolatedは各コンポーネントに個別のMultiThreadedExecutorを割り当て、コンポーネント間の処理を分離しながら同一プロセス内で実行します。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - Composition',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Intermediate/Composition.html'
  },
  {
    id: 'prod-020',
    type: 'choice',
    category: 'advanced',
    question: 'ROS 2のセキュリティで「認証」「暗号化」「アクセス制御」はそれぞれ何を保護しますか？',
    options: [
      'すべて同じ目的',
      '認証: 通信相手の身元確認、暗号化: データの機密性、アクセス制御: 許可された操作の制限',
      '認証: データの暗号化、暗号化: 身元確認、アクセス制御: ネットワーク分離',
      '認証: ファイル保護、暗号化: メモリ保護、アクセス制御: CPU保護'
    ],
    correctIndex: 1,
    explanation: '認証は通信相手が正当なノードであることを確認し、暗号化はデータを保護して盗聴を防ぎ、アクセス制御は各ノードが許可された操作のみを行えるよう制限します。',
    difficulty: 'hard',
    source: 'ROS 2 Documentation - Security',
    sourceUrl: 'https://docs.ros.org/en/jazzy/Tutorials/Advanced/Security/Security-Main.html'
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
